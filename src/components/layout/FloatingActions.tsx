'use client';
import { useRef } from 'react';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import ChatRounded from '@mui/icons-material/ChatRounded';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { company } from '@/data/content';
import { gsap, scrollToHash, useGSAP } from '@/lib/gsap';
import { onSplashDone } from '@/lib/splash';

const btnSx = {
  width: { xs: 52, md: 62 },
  height: { xs: 52, md: 63 },
  borderRadius: '13px',
  bgcolor: 'rgba(78,78,78,0.6)',
  backdropFilter: 'blur(8px)',
  display: 'grid',
  placeItems: 'center',
  border: 0,
  cursor: 'pointer',
  transition: 'transform .3s, background-color .3s',
  '&:hover': { transform: 'scale(1.08)', bgcolor: 'rgba(40,40,40,0.8)' },
} as const;

export default function FloatingActions() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const intro = gsap.fromTo(ref.current, { x: 120, autoAlpha: 0 }, { x: 0, autoAlpha: 1, delay: 0.9, duration: 0.9, ease: 'back.out(1.6)', paused: true });
    return onSplashDone(() => intro.play());
  });
  return (
    <Box ref={ref} sx={{ position: 'fixed', right: { xs: 12, md: 50 }, bottom: { xs: 16, md: 40 }, zIndex: 1200, display: 'grid', gap: '11px' }}>
      <Tooltip title="Send us a message" placement="left">
        <Box component="button" aria-label="Send us a message" onClick={() => scrollToHash('#contact')} sx={btnSx}>
          <ChatRounded sx={{ color: '#64B5F6', fontSize: 34 }} />
        </Box>
      </Tooltip>
      <Tooltip title="Chat on WhatsApp" placement="left">
        <Box component="a" aria-label="Chat on WhatsApp" href={company.whatsappHref} target="_blank" rel="noopener" sx={btnSx}>
          <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: '#29A71A', display: 'grid', placeItems: 'center' }}>
            <WhatsApp sx={{ color: '#fff', fontSize: 22 }} />
          </Box>
        </Box>
      </Tooltip>
    </Box>
  );
}
