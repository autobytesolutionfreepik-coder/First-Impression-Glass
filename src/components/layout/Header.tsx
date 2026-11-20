'use client';
import { useEffect, useRef, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import Collapse from '@mui/material/Collapse';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuRounded from '@mui/icons-material/MenuRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Logo from '@/components/ui/Logo';
import { company, navLinks, productMenu } from '@/data/content';
import { colors, fonts, gutter, maxContent, shadows } from '@/theme/tokens';
import { gsap, scrollToHash, useGSAP } from '@/lib/gsap';
import { onSplashDone } from '@/lib/splash';

const SECTION_IDS = ['home', 'about', 'products', 'gallery', 'reviews', 'faqs', 'contact'];

export default function Header() {
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('home');
  const [menuEl, setMenuEl] = useState<HTMLElement | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);

  // entrance + compact-on-scroll
  useGSAP(() => {
    const intro = gsap.fromTo(barRef.current, { yPercent: -100 }, { yPercent: 0, duration: 1, ease: 'expo.out', paused: true });
    const off = onSplashDone(() => intro.play());
    const onScroll = () => barRef.current?.classList.toggle('scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      off();
      window.removeEventListener('scroll', onScroll);
    };
  });

  // active link follows the section in view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (href: string) => {
    setMenuEl(null);
    setDrawer(false);
    if (href.startsWith('#')) {
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.location.href = `/${href}`;
        return;
      }
      setTimeout(() => scrollToHash(href), 10);
    } else {
      window.location.href = href;
    }
  };

  const linkSx = (isActive: boolean) => ({
    fontFamily: fonts.ui,
    fontSize: { md: 15, lg: 17, xl: 21.4 },
    fontWeight: isActive ? 800 : 400,
    color: isActive ? colors.primary : '#000',
    minWidth: 0,
    px: { md: 1, lg: 1.5 },
    py: 1,
    minHeight: 40,
    position: 'relative',
    '&::after': {
      content: '""',
      position: 'absolute',
      left: '50%',
      right: '50%',
      bottom: 4,
      height: 2,
      bgcolor: colors.primary,
      transition: 'left .35s, right .35s',
    },
    '&:hover': { bgcolor: 'transparent', color: colors.primary },
    '&:hover::after': { left: 12, right: 12 },
  });

  return (
    <>
      <AppBar
        ref={barRef}
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255,255,255,0.96)',
          backdropFilter: 'blur(20px)',
          boxShadow: shadows.header,
          color: '#000',
          transition: 'background-color .4s',
          '&.scrolled .hdr-inner': { height: { xs: 64, md: 76 } },
        }}
      >
        <Box sx={{ px: gutter }}>
          <Box
            className="hdr-inner"
            sx={{
              maxWidth: maxContent + 20,
              mx: 'auto',
              height: { xs: 68, md: 100 },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'height .4s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <Box component="a" href="#home" aria-label="First Impression Glass home" onClick={(e) => { e.preventDefault(); go('#home'); }} sx={{ textDecoration: 'none', display: 'flex' }}>
              <Logo />
            </Box>

            <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: { md: 0.5, lg: 2, xl: 3 } }}>
              {navLinks.map((l) =>
                l.hasMenu ? (
                  <Button
                    key={l.label}
                    disableRipple
                    aria-haspopup="menu"
                    aria-expanded={Boolean(menuEl)}
                    endIcon={<KeyboardArrowDownRounded sx={{ transition: 'transform .3s', transform: menuEl ? 'rotate(180deg)' : 'none' }} />}
                    onClick={(e) => setMenuEl(e.currentTarget)}
                    sx={linkSx(active === 'products')}
                  >
                    {l.label}
                  </Button>
                ) : (
                  <Button key={l.label} disableRipple href={l.href} onClick={(e) => { e.preventDefault(); go(l.href); }} sx={linkSx(active === l.href.slice(1))}>
                    {l.label}
                  </Button>
                ),
              )}
            </Box>

            <Button
              href={company.phoneHref}
              variant="contained"
              sx={{ display: { xs: 'none', md: 'inline-flex' }, fontFamily: fonts.ui, fontWeight: 600, fontSize: 18, px: 3.75, minHeight: 55, border: 'none', boxShadow: 'none' }}
              startIcon={<PhoneInTalkRounded sx={{ display: { md: 'none', lg: 'block' } }} />}
            >
              Call Us
            </Button>

            <IconButton aria-label="Open menu" onClick={() => setDrawer(true)} sx={{ display: { md: 'none' }, color: colors.primary, width: 48, height: 48 }}>
              <MenuRounded fontSize="large" />
            </IconButton>
          </Box>
        </Box>
      </AppBar>

      <Menu
        anchorEl={menuEl}
        open={Boolean(menuEl)}
        onClose={() => setMenuEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { sx: { mt: 1.5, borderRadius: 0, minWidth: 260, boxShadow: '0 24px 48px -12px rgba(0,0,0,.25)', borderTop: `3px solid ${colors.primary}` } } }}
      >
        {productMenu.map((m) => (
          <MenuItem key={m.label} onClick={() => go(m.href)} sx={{ fontFamily: fonts.ui, py: 1.4, '&:hover': { color: colors.primary, bgcolor: 'rgba(0,74,173,.06)' } }}>
            {m.label}
          </MenuItem>
        ))}
      </Menu>

      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)} slotProps={{ paper: { sx: { width: 'min(86vw, 360px)' } } }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee' }}>
          <Logo />
          <IconButton aria-label="Close menu" onClick={() => setDrawer(false)}>
            <CloseRounded />
          </IconButton>
        </Box>
        <List sx={{ px: 1 }}>
          {navLinks.map((l) =>
            l.hasMenu ? (
              <Box key={l.label}>
                <ListItemButton onClick={() => setMobileProducts((v) => !v)} sx={{ fontFamily: fonts.ui, fontSize: 18, py: 1.5, justifyContent: 'space-between' }}>
                  {l.label}
                  <KeyboardArrowDownRounded sx={{ transition: 'transform .3s', transform: mobileProducts ? 'rotate(180deg)' : 'none' }} />
                </ListItemButton>
                <Collapse in={mobileProducts}>
                  {productMenu.map((m) => (
                    <ListItemButton key={m.label} onClick={() => go(m.href)} sx={{ pl: 4, fontFamily: fonts.ui, color: colors.footerText }}>
                      {m.label}
                    </ListItemButton>
                  ))}
                </Collapse>
              </Box>
            ) : (
              <ListItemButton
                key={l.label}
                onClick={() => go(l.href)}
                sx={{ fontFamily: fonts.ui, fontSize: 18, py: 1.5, fontWeight: active === l.href.slice(1) ? 800 : 400, color: active === l.href.slice(1) ? colors.primary : '#000' }}
              >
                {l.label}
              </ListItemButton>
            ),
          )}
        </List>
        <Box sx={{ p: 2, mt: 'auto' }}>
          <Button fullWidth variant="contained" href={company.phoneHref} startIcon={<PhoneInTalkRounded />}>
            Call Us {company.phone}
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
