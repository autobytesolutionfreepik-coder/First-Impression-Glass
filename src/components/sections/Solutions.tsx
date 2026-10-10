'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { solutions } from '@/data/content';
import { colors, fluid, fonts } from '@/theme/tokens';
import { Section } from '@/components/ui/Section';
import { CtaButton } from '@/components/ui/Typo';
import LeadForm from '@/components/ui/LeadForm';
import { scrollToHash } from '@/lib/gsap';

const linkSx = {
  fontFamily: fonts.heading,
  fontWeight: 500,
  fontSize: fluid(14.5, 24),
  lineHeight: 1.5,
  color: '#000',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  cursor: 'pointer',
  transition: 'color .3s',
  '&:hover': { color: colors.primary },
};

export default function Solutions() {
  return (
    <Section id="solutions" sx={{ py: { xs: 7, md: 9, xl: 10 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 624px' }, gap: { xs: 5, lg: 6, xl: 9 }, alignItems: 'start' }}>
        <Box>
          <Typography data-reveal="up" variant="h2" sx={{ fontSize: fluid(30, 63), lineHeight: 1.11, color: '#000', mt: { lg: 5 } }}>
            {solutions.titleLine1}
            <br />
            <Box component="span" sx={{ color: colors.primary }}>{solutions.titleAccent}</Box> {solutions.titleEnd}
          </Typography>
          <Typography data-reveal="up" sx={{ fontFamily: fonts.heading, fontWeight: 500, fontSize: fluid(14, 24), textTransform: 'uppercase', mt: 0.5, whiteSpace: 'pre' }}>
            {solutions.subtitle}
          </Typography>

          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 3, md: 4.5 }, display: 'grid', gap: { xs: 2, md: 3 } }}>
            {solutions.groups.map((g) => (
              <Box component="li" key={g.title} data-reveal="left">
                <Box component="a" href="#visualizer" onClick={(e: React.MouseEvent) => { e.preventDefault(); scrollToHash('#visualizer'); }} sx={linkSx}>
                  {g.title}
                </Box>
                <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, pl: { xs: 2.5, md: 3.5 }, mt: 0.5 }}>
                  {g.items.map((it) => (
                    <Box component="li" key={it}>
                      <Box component="a" href="#products" onClick={(e: React.MouseEvent) => { e.preventDefault(); scrollToHash('#products'); }} sx={linkSx}>
                        {it}
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>

          <Box data-reveal="up" sx={{ mt: { xs: 4, md: 7 } }}>
            <CtaButton href="#visualizer">{solutions.cta}</CtaButton>
          </Box>
        </Box>

        <Box data-reveal="right" sx={{ bgcolor: 'rgba(217,217,217,0.5)', p: { xs: 2.5, sm: 4 } }}>
          <LeadForm
            look="filled"
            source="hero-quote"
            submitLabel={solutions.formCta}
            fullWidthSubmit
            fields={[
              { name: 'name', label: 'Your Name' },
              { name: 'email', label: 'Your Email' },
              { name: 'subject', label: 'Subject' },
              { name: 'message', label: 'Your Message', rows: 8 },
            ]}
          />
        </Box>
      </Box>
    </Section>
  );
}
