"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RotateCw, RefreshCw, Layers } from "lucide-react";

interface GlassBlock3DViewerProps {
  cols: number;
  rows: number;
  selectedStyle: string;
  selectedColorHex?: string;
  blockWidthInch?: number;
  blockHeightInch?: number;
}

const STYLE_COLOR_MAP: Record<string, { color: number; edgeColor: number; roughness: number; transmission: number }> = {
  "Wave Clear": { color: 0xffffff, edgeColor: 0xe0f2fe, roughness: 0.1, transmission: 0.95 },
  "Cobalt Wave": { color: 0xffffff, edgeColor: 0x1d4ed8, roughness: 0.12, transmission: 0.92 },
  "Diamond Cut": { color: 0xffffff, edgeColor: 0xe0f2fe, roughness: 0.15, transmission: 0.92 },
  "Ice Frosted": { color: 0xffffff, edgeColor: 0xf1f5f9, roughness: 0.35, transmission: 0.85 },
  "Emerald Ice": { color: 0xffffff, edgeColor: 0x059669, roughness: 0.15, transmission: 0.90 },
  "Bronze Diamond": { color: 0xffffff, edgeColor: 0xb45309, roughness: 0.15, transmission: 0.90 },
};

export function GlassBlock3DViewer({
  cols,
  rows,
  selectedStyle,
}: GlassBlock3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const [isRotating, setIsRotating] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf1f5f9);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, Math.max(cols, rows) * 2.2 + 3.5);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Clear existing children in container
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(10, 15, 12);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.6);
    dirLight2.position.set(-10, -10, -10);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1.2, 50);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);

    // 5. Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = isRotating;
    controls.autoRotateSpeed = 2.0;
    controls.maxPolarAngle = Math.PI - 0.1;
    controls.minPolarAngle = 0.1;
    controlsRef.current = controls;

    // 6. Create Glass Wall Group
    const wallGroup = new THREE.Group();

    const styleConfig = STYLE_COLOR_MAP[selectedStyle] || STYLE_COLOR_MAP["Wave Clear"];

    const blockWidth = 1.0;
    const blockHeight = 1.0;
    const blockDepth = 0.35;
    const mortarGap = 0.04;

    const blockGeometry = new THREE.BoxGeometry(blockWidth, blockHeight, blockDepth);

    // Texture Loader for Real Photographic Glass Face
    const textureMap: Record<string, string> = {
      "Wave Clear": "/images/configurator/block_wave_clear.png",
      "Cobalt Wave": "/images/configurator/block_cobalt_wave.png",
      "Diamond Cut": "/images/configurator/block_diamond_cut.png",
      "Ice Frosted": "/images/configurator/block_ice_frosted.png",
      "Emerald Ice": "/images/configurator/block_emerald_ice.png",
      "Bronze Diamond": "/images/configurator/block_bronze_diamond.png",
    };

    const texturePath = textureMap[selectedStyle] || "/images/configurator/block_wave_clear.png";
    const textureLoader = new THREE.TextureLoader();
    const glassTexture = textureLoader.load(texturePath);
    glassTexture.wrapS = THREE.ClampToEdgeWrapping;
    glassTexture.wrapT = THREE.ClampToEdgeWrapping;

    // Mortar Frame Outer Border
    const totalW = cols * (blockWidth + mortarGap);
    const totalH = rows * (blockHeight + mortarGap);

    const frameGeometry = new THREE.BoxGeometry(totalW + 0.15, totalH + 0.15, blockDepth + 0.04);
    const frameMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.05,
    });
    const frameMesh = new THREE.Mesh(frameGeometry, frameMaterial);
    frameMesh.position.set(0, 0, -0.03);
    wallGroup.add(frameMesh);

    // Mortar Backing Grid - Crisp White Mortar Joints
    const mortarBackingGeometry = new THREE.BoxGeometry(totalW, totalH, blockDepth - 0.06);
    const mortarBackingMaterial = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.3,
    });
    const mortarBackingMesh = new THREE.Mesh(mortarBackingGeometry, mortarBackingMaterial);
    mortarBackingMesh.position.set(0, 0, -0.02);
    wallGroup.add(mortarBackingMesh);

    // Glass Materials: Front/Back use mapped glass texture, Sides use clean translucent edge
    const glassFrontMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map: glassTexture,
      transmission: styleConfig.transmission,
      opacity: 0.95,
      transparent: true,
      roughness: styleConfig.roughness,
      ior: 1.52,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      thickness: 0.3,
    });

    const glassSideMaterial = new THREE.MeshPhysicalMaterial({
      color: styleConfig.edgeColor,
      transmission: styleConfig.transmission * 0.9,
      opacity: 0.9,
      transparent: true,
      roughness: 0.2,
      ior: 1.52,
      reflectivity: 0.8,
      clearcoat: 0.8,
      thickness: 0.3,
    });

    // BoxGeometry materials array: [Right, Left, Top, Bottom, Front, Back]
    const blockMaterials = [
      glassSideMaterial,
      glassSideMaterial,
      glassSideMaterial,
      glassSideMaterial,
      glassFrontMaterial,
      glassFrontMaterial,
    ];

    const startX = -((cols - 1) * (blockWidth + mortarGap)) / 2;
    const startY = -((rows - 1) * (blockHeight + mortarGap)) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const blockMesh = new THREE.Mesh(blockGeometry, blockMaterials);
        blockMesh.position.set(
          startX + c * (blockWidth + mortarGap),
          startY + r * (blockHeight + mortarGap),
          0.04
        );
        blockMesh.castShadow = true;
        blockMesh.receiveShadow = true;
        wallGroup.add(blockMesh);
      }
    }

    scene.add(wallGroup);

    // 7. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      controls.autoRotate = isRotating;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      controls.dispose();
      renderer.dispose();
      blockGeometry.dispose();
      frameGeometry.dispose();
      mortarBackingGeometry.dispose();
      glassFrontMaterial.dispose();
      glassSideMaterial.dispose();
      frameMaterial.dispose();
      mortarBackingMaterial.dispose();
    };
  }, [cols, rows, selectedStyle, isRotating]);

  const handleResetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="relative w-full h-full min-h-[380px] sm:min-h-[460px] bg-gradient-to-br from-slate-200 via-slate-100 to-slate-300 rounded-sm overflow-hidden select-none group">
      {/* 3D Canvas Mount Point */}
      <div ref={mountRef} className="w-full h-full min-h-[380px] sm:min-h-[460px] cursor-grab active:cursor-grabbing" />

      {/* Control Overlay Buttons */}
      <div className="absolute top-4 right-4 flex items-center space-x-2 z-20">
        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`p-2.5 rounded-full backdrop-blur-md transition shadow-md ${
            isRotating
              ? "bg-[#004AAD] text-white"
              : "bg-white/80 text-slate-700 hover:bg-white"
          }`}
          title={isRotating ? "Pause Auto-Rotation" : "Start Auto-Rotation"}
        >
          <RotateCw className={`w-4 h-4 ${isRotating ? "animate-spin" : ""}`} />
        </button>

        <button
          onClick={handleResetView}
          className="p-2.5 bg-white/80 hover:bg-white text-slate-700 rounded-full backdrop-blur-md transition shadow-md"
          title="Reset Camera View"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* 360° Drag Hint Overlay */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
        <div className="px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full text-white text-[11px] font-['Montserrat'] flex items-center space-x-2 shadow-lg">
          <Layers className="w-3.5 h-3.5 text-sky-400" />
          <span>360° Interactive 3D Preview (Drag to Rotate)</span>
        </div>
      </div>
    </div>
  );
}
