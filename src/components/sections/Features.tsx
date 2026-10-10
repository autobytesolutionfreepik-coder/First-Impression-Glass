'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SettingsSuggestOutlined from '@mui/icons-material/SettingsSuggestOutlined';
import DesignServicesOutlined from '@mui/icons-material/DesignServicesOutlined';
import WorkspacePremiumOutlined from '@mui/icons-material/WorkspacePremiumOutlined';
import { features } from '@/data/content';
import { colors, fluid } from '@/theme/tokens';
import { Section } from '@/components/ui/Section';
import { Body } from '@/components/ui/Typo';

const ICONS = { experience: SettingsSuggestOutlined, artistic: DesignServicesOutlined, quality: WorkspacePremiumOutlined };

export default function Features() {
  return (
    <Section sx={{ py: { xs: 7, md: 11 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
        {features.map((f, i) => {
          const Icon = ICONS[f.icon];
          return (
            <Box
              key={f.title}
              data-reveal="up"
              sx={{
                textAlign: 'center',
                px: { xs: 1, md: 3, xl: 5 },
                py: { xs: 3.5, md: 1 },
                borderLeft: { md: i ? '1px solid #000' : 'none' },
                borderTop: { xs: i ? '1px solid rgba(0,0,0,.15)' : 'none', md: 'none' },
                '&:hover .ficon': { transform: 'translateY(-6px) rotate(-6deg)', bgcolor: colors.primary, color: '#fff' },
              }}
            >
              <Box
                className="ficon"
                sx={{
                  width: 100,
                  height: 100,
                  mx: 'auto',
                  borderRadius: '50%',
                  bgcolor: 'rgba(181,181,181,0.3)',
                  color: colors.primary,
                  display: 'grid',
                  placeItems: 'center',
                  transition: 'all .5s cubic-bezier(.2,.8,.2,1)',
                }}
              >
                <Icon sx={{ fontSize: 46 }} />
              </Box>
              <Typography variant="h5" sx={{ mt: 1.5, fontSize: fluid(19, 24), color: colors.primary, lineHeight: 1.5 }}>
                {f.title}
              </Typography>
              <Body sx={{ mt: 1, maxWidth: 520, mx: 'auto' }}>{f.text}</Body>
            </Box>
          );
        })}
      </Box>
    </Section>
  );
}
