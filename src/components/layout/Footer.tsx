'use client';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FacebookRounded from '@mui/icons-material/FacebookRounded';
import LinkedIn from '@mui/icons-material/LinkedIn';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import LocalPhoneRounded from '@mui/icons-material/LocalPhoneRounded';
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded';
import Logo from '@/components/ui/Logo';
import { YelpIcon } from '@/components/ui/BrandIcons';
import { company, footer } from '@/data/content';
import { colors, fluid, fonts, gutter } from '@/theme/tokens';
import { goToHash, gsap } from '@/lib/gsap';

const headSx = { fontFamily: fonts.body, fontWeight: 700, fontSize: fluid(14, 18), letterSpacing: '0.1em', textTransform: 'uppercase', color: '#000' } as const;
const linkSx = {
  fontFamily: fonts.ui,
  fontSize: fluid(16, 24),
  lineHeight: 1.5,
  color: colors.footerText,
  textDecoration: 'none',
  width: 'fit-content',
  backgroundImage: `linear-gradient(${colors.primary}, ${colors.primary})`,
  backgroundSize: '0% 1.5px',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '0 100%',
  transition: 'background-size .4s, color .3s',
  '&:hover': { color: colors.primary, backgroundSize: '100% 1.5px' },
} as const;

function NavCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <Box>
      <Typography component="h2" sx={headSx}>{title}</Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 2.5, md: 6 }, display: 'grid', gap: { xs: 1.25, md: 3 } }}>
        {links.map((l) => (
          <li key={l.label}>
            <Box component="a" href={l.href} onClick={(e: React.MouseEvent) => { if (l.href.length > 1) { e.preventDefault(); goToHash(l.href); } }} sx={linkSx}>
              {l.label}
            </Box>
          </li>
        ))}
      </Box>
    </Box>
  );
}

export default function Footer() {
  const contactRows = [
    { icon: PlaceOutlined, text: company.address, href: company.mapHref },
    { icon: LocalPhoneRounded, text: company.phone, href: company.phoneHref },
    { icon: MailOutlineRounded, text: company.email, href: `mailto:${company.email}` },
  ];
  return (
    <Box component="footer" sx={{ px: gutter, pt: { xs: 6, md: 9 }, pb: 3, bgcolor: '#fff' }}>
      <Box
        sx={{
          maxWidth: 1728,
          mx: 'auto',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: '1.6fr 0.55fr 0.75fr 1.05fr' },
          gap: { xs: 4, lg: 6 },
        }}
      >
        <Box sx={{ gridColumn: { sm: '1 / -1', lg: 'auto' } }} data-reveal="up">
          <Logo size="lg" />
          <Typography sx={{ mt: 2, fontFamily: fonts.ui, fontSize: fluid(15, 21), lineHeight: 1.43, color: colors.footerText, maxWidth: 624 }}>{footer.blurb}</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
            {[
              { label: 'Facebook', href: company.socials.facebook, icon: <FacebookRounded /> },
              { label: 'LinkedIn', href: company.socials.linkedin, icon: <LinkedIn sx={{ bgcolor: '#000', color: '#fff', borderRadius: '50%', p: '3px' }} /> },
              { label: 'Yelp', href: company.socials.yelp, icon: <YelpIcon /> },
            ].map((s) => (
              <IconButton key={s.label} aria-label={s.label} href={s.href} target="_blank" rel="noopener" sx={{ color: '#000', p: 0.75, '&:hover': { color: colors.primary, transform: 'translateY(-3px)' }, transition: 'all .3s' }}>
                {s.icon}
              </IconButton>
            ))}
          </Box>
        </Box>
        <Box data-reveal="up"><NavCol title="Navigation" links={footer.navigation} /></Box>
        <Box data-reveal="up"><NavCol title="Resources" links={footer.resources} /></Box>
        <Box data-reveal="up" sx={{ gridColumn: { sm: '1 / -1', lg: 'auto' } }}>
          <Typography component="h2" sx={headSx}>Contact</Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 2.5, md: 6 }, display: 'grid', gap: 3 }}>
            {contactRows.map(({ icon: Icon, text, href }) => (
              <Box component="li" key={text} sx={{ display: 'flex', gap: 2.25, alignItems: 'center' }}>
                <Icon sx={{ fontSize: 22, flexShrink: 0 }} />
                <Box component="a" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" sx={{ ...linkSx, fontSize: fluid(15, 21), lineHeight: 1.43, wordBreak: 'break-word' }}>
                  {text}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1853, mx: 'auto', mt: { xs: 5, md: 4 }, borderTop: `1.33px solid ${colors.divider}`, pt: 2.5, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 1.5, fontFamily: fonts.footer, fontSize: fluid(14, 24), letterSpacing: '-0.02em', color: colors.divider, textAlign: 'center' }}>
        <span>{footer.copyright}</span>
        <Box component="button" onClick={() => gsap.to(window, { duration: 1, ease: 'power3.inOut', scrollTo: { y: 0 } })} sx={{ all: 'unset', cursor: 'pointer', textDecoration: 'underline', '&:hover': { color: colors.primary } }}>
          Back to Top
        </Box>
        <Box sx={{ display: 'flex', gap: 2.5 }}>
          <Box component="a" href="#" sx={{ textDecoration: 'none', '&:hover': { color: colors.primary } }}>Privacy Policy</Box>
          <span aria-hidden>I</span>
          <Box component="a" href="#" sx={{ textDecoration: 'none', '&:hover': { color: colors.primary } }}>Terms &amp; Conditions</Box>
        </Box>
      </Box>
    </Box>
  );
}
