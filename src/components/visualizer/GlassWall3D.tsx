'use client';
import { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { RoundedBoxGeometry } from 'three-stdlib';
import { gsap } from 'gsap';
import { JOINT, type BlockSize, type BlockStyle } from '@/data/visualizer';
import { getGlassTextures, getRealTextureUrl, makeBackdrop } from './textures';

export type WallView = 'front' | 'angle' | 'close';
export type WallHandle = { snapshot: () => string | null; setView: (v: WallView) => void };

type Props = {
  style: BlockStyle;
  size: BlockSize;
  /** front-face photo of the real block; when set every block on the wall uses it */
  photo?: string;
  cols: number;
  rows: number;
  frame: 'vinyl' | 'mortar';
  mood: 'day' | 'evening';
  autoRotate: boolean;
};

/** world units per inch, chosen so the wall always fits the preview */
function useScale(cols: number, rows: number, size: BlockSize) {
  const w = cols * size.w + (cols - 1) * JOINT;
  const h = rows * size.h + (rows - 1) * JOINT;
  return { w, h, s: 3.2 / Math.max(w, h * 1.05) };
}

/* ---------------- blocks (single InstancedMesh) ---------------- */
function Blocks({ style, size, cols, rows, photo }: Pick<Props, 'style' | 'size' | 'cols' | 'rows' | 'photo'>) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const count = cols * rows;
  const start = useRef(0);
  const done = useRef(false);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const geometry = useMemo(() => {
    const g = new RoundedBoxGeometry(size.w, size.h, size.depth * 0.75, 3, Math.min(size.w, size.h) * 0.07);
    return g;
  }, [size]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  const material = useMemo(() => {
    const realUrl = photo ?? getRealTextureUrl(style.id, size.id);
    const tex = getGlassTextures(style, size.w / size.h);

    if (realUrl) {
      const loader = new THREE.TextureLoader();
      const realTexture = loader.load(realUrl);
      realTexture.colorSpace = THREE.SRGBColorSpace;
      realTexture.anisotropy = 8;

      const isBronze = !photo && style.id.includes('bronze');
      const m = new THREE.MeshPhysicalMaterial({
        color: isBronze ? new THREE.Color('#e0b585') : new THREE.Color('#ffffff'),
        map: realTexture,
        normalMap: tex.normal,
        normalScale: new THREE.Vector2(0.2, 0.2),
        roughness: 0.1,
        metalness: 0.01,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transmission: 0.06,
        ior: 1.5,
        specularIntensity: 1.0,
        envMapIntensity: 1.2,
      });
      return m;
    }

    const hsl = { h: 0, s: 0, l: 0 };
    new THREE.Color(style.tint).getHSL(hsl);
    const coloured = hsl.s > 0.35 && hsl.l < 0.75;
    const m = new THREE.MeshPhysicalMaterial({
      color: coloured ? new THREE.Color(style.tint).lerp(new THREE.Color('#ffffff'), 0.25) : new THREE.Color(style.tint),
      map: tex.map,
      normalMap: tex.normal,
      normalScale: new THREE.Vector2(0.9, 0.9),
      transmission: coloured ? 0.72 : 1 - style.frost * 0.25,
      thickness: size.depth * 0.6,
      ior: 1.5,
      roughness: 0.04 + style.frost * 0.55,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      attenuationColor: new THREE.Color(style.tint),
      attenuationDistance: coloured ? 4 : 20,
      envMapIntensity: 1.3,
      specularIntensity: 1,
    });
    return m;
  }, [style, size, photo]);
  useEffect(() => () => material.dispose(), [material]);

  // restart build-in animation whenever the layout changes
  useLayoutEffect(() => {
    start.current = performance.now();
    done.current = false;
  }, [cols, rows, size, style, photo]);

  const reduce = useMemo(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  useFrame(() => {
    const m = mesh.current;
    if (!m || done.current) return;
    const t = (performance.now() - start.current) / 1000;
    const ox = ((cols - 1) * (size.w + JOINT)) / 2;
    const oy = ((rows - 1) * (size.h + JOINT)) / 2;
    let allDone = true;
    const stepDelay = Math.min(0.05, 1.2 / Math.max(rows, 1));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const delay = r * stepDelay + c * stepDelay * 0.35;
        let p = reduce ? 1 : Math.min(1, Math.max(0, (t - delay) / 0.55));
        if (p < 1) allDone = false;
        p = 1 - Math.pow(1 - p, 3); // easeOutCubic
        dummy.position.set(c * (size.w + JOINT) - ox, r * (size.h + JOINT) - oy + (1 - p) * size.h * 1.5, (1 - p) * size.depth * 3);
        dummy.scale.setScalar(0.001 + p * 0.999);
        dummy.rotation.set((1 - p) * -0.6, 0, 0);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
    }
    m.instanceMatrix.needsUpdate = true;
    if (allDone) done.current = true;
  });

  return <instancedMesh key={`${cols}x${rows}-${size.id}`} ref={mesh} args={[geometry, material, count]} castShadow />;
}

/* ---------------- mortar joints or vinyl frame ---------------- */
function Joints({ size, cols, rows, frame }: Pick<Props, 'size' | 'cols' | 'rows' | 'frame'>) {
  const w = cols * size.w + (cols - 1) * JOINT;
  const h = rows * size.h + (rows - 1) * JOINT;
  const d = size.depth * 0.55;
  const isVinyl = frame === 'vinyl';
  const colour = isVinyl ? '#f7f7f5' : '#c9c6bf';
  const bars: { p: [number, number, number]; s: [number, number, number] }[] = [];
  for (let c = 1; c < cols; c++) bars.push({ p: [-w / 2 + c * (size.w + JOINT) - JOINT / 2, 0, -0.05], s: [JOINT * 1.6, h, d] });
  for (let r = 1; r < rows; r++) bars.push({ p: [0, -h / 2 + r * (size.h + JOINT) - JOINT / 2, -0.05], s: [w, JOINT * 1.6, d] });
  const t = isVinyl ? 2.2 : 0.9; // perimeter thickness (in)
  const fd = isVinyl ? size.depth * 1.05 : d;
  const perimeter: { p: [number, number, number]; s: [number, number, number] }[] = [
    { p: [0, h / 2 + t / 2, 0], s: [w + t * 2, t, fd] },
    { p: [0, -h / 2 - t / 2, 0], s: [w + t * 2, t, fd] },
    { p: [-w / 2 - t / 2, 0, 0], s: [t, h, fd] },
    { p: [w / 2 + t / 2, 0, 0], s: [t, h, fd] },
  ];
  return (
    <group>
      {bars.map((b, i) => (
        <mesh key={`j${i}`} position={b.p}>
          <boxGeometry args={b.s} />
          <meshStandardMaterial color={colour} roughness={0.9} />
        </mesh>
      ))}
      {perimeter.map((b, i) =>
        isVinyl ? (
          <RoundedBox key={`p${i}`} args={b.s} radius={0.3} smoothness={3} position={b.p} castShadow receiveShadow>
            <meshPhysicalMaterial color={colour} roughness={0.35} clearcoat={0.6} />
          </RoundedBox>
        ) : (
          <mesh key={`p${i}`} position={b.p} castShadow>
            <boxGeometry args={b.s} />
            <meshStandardMaterial color={colour} roughness={0.95} />
          </mesh>
        ),
      )}
    </group>
  );
}

function Backdrop({ mood }: { mood: Props['mood'] }) {
  const tex = useMemo(() => makeBackdrop(mood), [mood]);
  useEffect(() => () => tex.dispose(), [tex]);
  return (
    <mesh position={[0, 0.4, -3.2]}>
      <planeGeometry args={[14, 8.75]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/* camera presets driven by GSAP */
const VIEWS: Record<WallView, [number, number, number]> = {
  front: [0, 0.1, 5.2],
  angle: [-3.1, 0.9, 4.1],
  close: [1.2, 0.3, 2.6],
};

const Rig = forwardRef<WallHandle, { autoRotate: boolean }>(function Rig({ autoRotate }, ref) {
  const { camera, gl, scene } = useThree();
  const controls = useRef<OrbitControlsImpl>(null);
  useImperativeHandle(ref, () => ({
    setView: (v) => {
      const [x, y, z] = VIEWS[v];
      gsap.to(camera.position, { x, y, z, duration: 1.4, ease: 'power3.inOut', onUpdate: () => controls.current?.update() });
      if (controls.current) gsap.to(controls.current.target, { x: 0, y: 0, z: 0, duration: 1.4, ease: 'power3.inOut' });
    },
    snapshot: () => {
      gl.render(scene, camera);
      return gl.domElement.toDataURL('image/png');
    },
  }));
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={2.2}
      maxDistance={8}
      minPolarAngle={Math.PI * 0.28}
      maxPolarAngle={Math.PI * 0.58}
      minAzimuthAngle={-Math.PI * 0.42}
      maxAzimuthAngle={Math.PI * 0.42}
      autoRotate={autoRotate}
      autoRotateSpeed={0.9}
    />
  );
});

/** gentle sway so the glass catches the light while idle */
function Sway({ children, enabled }: { children: React.ReactNode; enabled: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    g.current.rotation.y = enabled ? Math.sin(clock.elapsedTime * 0.35) * 0.06 : THREE.MathUtils.lerp(g.current.rotation.y, 0, 0.05);
  });
  return <group ref={g}>{children}</group>;
}

const GlassWall3D = forwardRef<WallHandle, Props>(function GlassWall3D(props, ref) {
  const { style, size, photo, cols, rows, frame, mood, autoRotate } = props;
  const { s, h } = useScale(cols, rows, size);
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.ACESFilmicToneMapping }}
      camera={{ position: VIEWS.front, fov: 38, near: 0.1, far: 60 }}
      style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
      aria-label={`3D preview: ${style.name} glass blocks, ${cols} by ${rows}`}
    >
      <color attach="background" args={[mood === 'day' ? '#eef1f4' : '#1d2230']} />
      <ambientLight intensity={mood === 'day' ? 0.55 : 0.3} />
      <directionalLight position={[3, 5, 4]} intensity={mood === 'day' ? 1.6 : 1.1} color={mood === 'day' ? '#ffffff' : '#ffd6a8'} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[0, 1, -2.5]} intensity={mood === 'day' ? 6 : 10} color={mood === 'day' ? '#ffffff' : '#ffb27a'} distance={8} />

      <Backdrop mood={mood} />

      <Sway enabled={!autoRotate}>
        <group scale={s}>
          <Blocks style={style} size={size} cols={cols} rows={rows} photo={photo} />
          <Joints size={size} cols={cols} rows={rows} frame={frame} />
        </group>
      </Sway>

      <ContactShadows position={[0, -(h * s) / 2 - 0.12, 0]} opacity={0.45} scale={7} blur={2.4} far={2} />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[5, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} color={mood === 'day' ? '#dfefff' : '#ffcf9e'} />
        <Lightformer form="ring" intensity={4} position={[2, 2, -4]} scale={2} />
      </Environment>

      <Rig ref={ref} autoRotate={autoRotate} />
    </Canvas>
  );
});

export default GlassWall3D;
