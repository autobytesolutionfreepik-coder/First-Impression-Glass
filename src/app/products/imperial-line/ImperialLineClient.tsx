'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import WbSunnyOutlined from '@mui/icons-material/WbSunnyOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import ArchitectureOutlined from '@mui/icons-material/ArchitectureOutlined';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import Visualizer from '@/components/visualizer/Visualizer';
import LeadForm from '@/components/ui/LeadForm';
import ProductCatalog from '@/components/products/ProductCatalog';
import { products as catalogProducts } from '@/data/products';

const imperialBlocks = catalogProducts.filter((p) => p.category === 'thinline' || p.category === 'premiere');
const imperialCount = imperialBlocks.length;
const imperialHeroBlocks = ['thinline-nubio', 'thinline-alpha', 'thinline-aktis', 'premiere-cortina', 'premiere-icescapes', 'premiere-argus']
  .map((s) => imperialBlocks.find((p) => p.slug === s))
  .filter((p): p is (typeof imperialBlocks)[number] => Boolean(p));
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  thinlineSizeMatrix,
  premiereSizeMatrix,
  thinlinePhysicalData,
  premierePhysicalData,
  physicalDataFootnotes,
  imperialFaqs,
  type PhysicalDesignRow,
} from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';


export default function ImperialLineClient() {

  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        {/* Breadcrumb & Hero */}
        <Box
          sx={{
            bgcolor: '#041627',
            color: '#fff',
            pt: { xs: 5, md: 8 },
            pb: { xs: 6, md: 9 },
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle glass background pattern */}
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: 0.12,
              backgroundImage:
                'linear-gradient(rgba(62,193,243,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(62,193,243,.25) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter, position: 'relative', zIndex: 1 }}>
            {/* Breadcrumb */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>
                Home
              </Link>
              <span>/</span>
              <Link href="/#products" style={{ color: '#90caf9', textDecoration: 'none' }}>
                Products
              </Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>
                Seves Imperial Line
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, lg: 8 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    bgcolor: 'rgba(62,193,243,0.15)',
                    border: '1px solid rgba(62,193,243,0.3)',
                    px: 1.75,
                    py: 0.75,
                    mb: 2.5,
                  }}
                >
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6' }}>
                    SEVES GLASS BLOCK® · NORTH AMERICA
                  </Typography>
                </Box>

                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: fonts.heading,
                    fontWeight: 700,
                    fontSize: fluid(38, 64),
                    lineHeight: 1.08,
                    letterSpacing: '0.01em',
                    textTransform: 'uppercase',
                  }}
                >
                  Imperial Line Patterns, Sizes & 3D Visualizer
                </Typography>

                <Typography
                  sx={{
                    mt: 2.5,
                    fontFamily: fonts.body,
                    fontSize: fluid(16, 22),
                    lineHeight: 1.45,
                    color: 'rgba(255,255,255,0.85)',
                    maxWidth: 780,
                  }}
                >
                  Master stocking distributor of the entire Seves Imperial Line in Red Oak, TX. Explore the <strong>3" THINLINE® Series</strong> for lightweight energy-efficient residential projects, the <strong>4" PREMIERE® Series</strong> for commercial stability and curved shape transitions, and code-certified <strong>60 & 90-minute Fire-Rated</strong> assemblies.
                </Typography>

                {/* Badges row */}
                <Box sx={{ mt: 3.5, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  <Chip
                    icon={<ShieldOutlined sx={{ color: '#fff !important', fontSize: 16 }} />}
                    label="3&quot; Thinline & 4&quot; Premiere Series"
                    sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
                  />
                  <Chip
                    icon={<ArchitectureOutlined sx={{ color: '#fff !important', fontSize: 16 }} />}
                    label="End Blocks, Allbends, Tridrons & Corners"
                    sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
                  />
                  <Chip
                    icon={<LocalFireDepartmentRounded sx={{ color: '#ffb74d !important', fontSize: 16 }} />}
                    label="UL 60 & 90 Min Fire-Rated"
                    sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
                  />
                  <Chip
                    icon={<CheckCircleRounded sx={{ color: '#81c784 !important', fontSize: 16 }} />}
                    label="In Stock Now in Texas"
                    sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
                  />
                </Box>

                {/* CTAs */}
                <Box sx={{ mt: 4.5, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <Button
                    variant="contained"
                    href="#imperial-visualizer"
                    startIcon={<AutoAwesomeRounded />}
                    sx={{
                      bgcolor: '#004AAD',
                      color: '#fff',
                      px: 3.5,
                      py: 1.5,
                      fontFamily: fonts.ui,
                      fontWeight: 700,
                      fontSize: 16,
                      border: 'none',
                      boxShadow: '0 8px 24px rgba(0,74,173,.4)',
                      '&:hover': { bgcolor: '#003882' },
                    }}
                  >
                    Launch 3D Visualizer
                  </Button>
                  <Button
                    variant="outlined"
                    href="#quote-section"
                    sx={{
                      borderColor: 'rgba(255,255,255,0.4)',
                      color: '#fff',
                      px: 3.5,
                      py: 1.5,
                      fontFamily: fonts.ui,
                      fontWeight: 700,
                      fontSize: 16,
                      '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
                    }}
                  >
                    Request Bulk Pricing
                  </Button>
                  <Button
                    variant="text"
                    href={company.phoneHref}
                    startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />}
                    sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}
                  >
                    Call {company.phone}
                  </Button>
                </Box>
              </Grid>

              {/* Brochure Preview Card */}
              <Grid size={{ xs: 12, lg: 4 }}>
                <Box
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    p: 2.5,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#64B5F6', fontWeight: 700 }}>
                    Seves Imperial Line
                  </Typography>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, color: '#fff', mt: 0.5 }}>
                    {imperialCount} Blocks &amp; Shapes In Stock
                  </Typography>
                  <Box sx={{ mt: 2, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                    {imperialHeroBlocks.map((p) => (
                      <Box key={p.slug} component={Link} href={`/product/${p.slug}`} aria-label={`${p.name} details`} sx={{ display: 'block', position: 'relative', aspectRatio: '1 / 1', bgcolor: colors.surface, transition: 'transform .3s', '&:hover': { transform: 'translateY(-3px)' } }}>
                        <Image src={p.image} alt={p.name} fill quality={90} sizes="120px" style={{ objectFit: 'contain' }} />
                      </Box>
                    ))}
                  </Box>
                  <Typography sx={{ mt: 1.5, fontFamily: fonts.ui, fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>
                    3” Thinline® and 4” Premiere™ patterns, special shapes, nominal vs actual dimensions and UL fire ratings.
                  </Typography>
                  <Button
                    fullWidth
                    variant="outlined"
                    href="#size-matrices"
                    endIcon={<ArrowForwardRounded />}
                    sx={{ mt: 2, borderColor: '#64B5F6', color: '#64B5F6', fontFamily: fonts.ui, fontWeight: 700 }}
                  >
                    View Engineering Sizes Table
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>

        {/* AI 3D Visualizer Section */}
        <Visualizer only={['thinline', 'premiere']} id="imperial-visualizer" />

        {/* Product Catalogue Section with Filter Tabs */}
        <ProductCatalog category="thinline" />
        <ProductCatalog category="premiere" band="grey" />

        {/* Engineering Tables: Nominal & Actual Size Matrices */}
        <Section id="size-matrices" sx={{ bgcolor: colors.surface, py: { xs: 7, md: 9.5 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 960, mx: 'auto', mb: 6 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(0,74,173,.08)', px: 1.5, py: 0.5, mb: 1 }}>
              <ArchitectureOutlined sx={{ color: colors.primary, fontSize: 18 }} />
              <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.primary }}>
                Architectural Specification Charts
              </Typography>
            </Box>
            <SectionTitle>Nominal and Actual Sizes Matrix</SectionTitle>
            <SubCopy sx={{ mt: 0.5 }}>
              Standard Imperial dimensions for modular layout planning. Joint thickness allowance is ¼" for both mortar and silicone spacer systems.
            </SubCopy>
          </Box>

          <Grid container spacing={{ xs: 4, lg: 5 }}>
            {/* 3" Thinline Matrix */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <Paper sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 24, color: colors.heading }}>
                    3" THINLINE® Series Sizes
                  </Typography>
                  <Chip label="Depth: 3⅛&quot; Actual" size="small" sx={{ bgcolor: colors.primary, color: '#fff', fontFamily: fonts.ui, fontWeight: 700 }} />
                </Box>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f4f6f8' }}>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Pattern</TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          8×8×3<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>7¾×7¾×3⅛</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          6×8×3<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>5¾×7¾×3⅛</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          6×6×3<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>5¾×5¾×3⅛</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          4×8×3<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>3¾×7¾×3⅛</small>
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {thinlineSizeMatrix.map((row) => (
                        <TableRow key={row.pattern} hover>
                          <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 600 }}>
                            {row.pattern}
                            {row.energySaving && (
                              <Chip label="Energy" size="small" sx={{ ml: 1, height: 18, fontSize: 10, bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700 }} />
                            )}
                          </TableCell>
                          <TableCell align="center">{row.s8x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s6x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s6x6 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s4x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>

            {/* 4" Premiere Matrix */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <Paper sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 24, color: colors.heading }}>
                    4" PREMIERE® Series Sizes
                  </Typography>
                  <Chip label="Depth: 3⅞&quot; Actual" size="small" sx={{ bgcolor: colors.primary, color: '#fff', fontFamily: fonts.ui, fontWeight: 700 }} />
                </Box>
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f4f6f8' }}>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Pattern</TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          8×8×4<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>7¾×7¾</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          6×8×4<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>5¾×7¾</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          6×6×4<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>5¾×5¾</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          4×8×4<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>3¾×7¾</small>
                        </TableCell>
                        <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>
                          12×12×4<br />
                          <small style={{ fontWeight: 400, color: '#777' }}>11¾×11¾</small>
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {premiereSizeMatrix.map((row) => (
                        <TableRow key={row.pattern} hover>
                          <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 600 }}>{row.pattern}</TableCell>
                          <TableCell align="center">{row.s8x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s6x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s6x6 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">{row.s4x8 ? <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} /> : '—'}</TableCell>
                          <TableCell align="center">
                            {row.s12x12 ? (
                              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <CheckCircleRounded sx={{ color: '#2e7d32', fontSize: 18 }} />
                                {row.note && (
                                  <span style={{ fontSize: 9.5, fontWeight: 800, color: colors.primary, letterSpacing: '0.05em' }}>
                                    {row.note}
                                  </span>
                                )}
                              </Box>
                            ) : (
                              '—'
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>

          {/* Full Physical & Design Data Tables */}
          <Box sx={{ mt: 6, display: 'grid', gap: 5 }}>
            <PhysicalDataTable
              title='3" Thinline® Series Physical & Design Data'
              badge="Depth: 3⅛&quot; Actual · 24 Configurations"
              rows={thinlinePhysicalData}
              footnotes={physicalDataFootnotes.slice(0, 5)}
            />
            <PhysicalDataTable
              title='4" Premiere™ Series Physical & Design Data'
              badge="Depth: 3⅞&quot; Actual · 24 Configurations"
              rows={premierePhysicalData}
              footnotes={physicalDataFootnotes}
            />
          </Box>
        </Section>


        {/* FAQs */}
        <Section sx={{ bgcolor: colors.surface, py: { xs: 7, md: 9 } }}>
          <Box sx={{ maxWidth: 880, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
              <SectionTitle>Frequently Asked Questions · Imperial Line</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Everything you need to know about selecting, designing, and installing Seves Imperial glass block systems.</SubCopy>
            </Box>

            {imperialFaqs.map((faq, i) => (
              <Accordion key={i} sx={{ borderRadius: '0 !important', mb: 1.5, '&:before': { display: 'none' }, boxShadow: '0 2px 6px rgba(0,0,0,.04)' }}>
                <AccordionSummary expandIcon={<ExpandMoreRounded sx={{ color: colors.primary }} />}>
                  <Typography sx={{ fontFamily: fonts.heading, fontWeight: 600, fontSize: 18, color: colors.heading }}>
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ pt: 0, pb: 2.5 }}>
                  <Typography sx={{ fontFamily: fonts.body, fontSize: 15, color: colors.body, lineHeight: 1.6 }}>
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Section>

        {/* Quote Form Section */}
        <Section id="quote-section" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Get an Estimate for Your Imperial Project</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>
                Speak with our master glass block specialists in Red Oak, TX. We provide material take-offs, custom pre-assembled panels, and full installation accessories.
              </SubCopy>
            </Box>

            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="imperial-line-page"
                submitLabel="Send Imperial Line Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Series, Pattern, Approximate Wall Dimensions)', rows: 4 },
                ]}
              />
            </Paper>
          </Container>
        </Section>
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}

function PhysicalDataTable({
  title,
  badge,
  rows,
  footnotes,
}: {
  title: string;
  badge: string;
  rows: PhysicalDesignRow[];
  footnotes: string[];
}) {
  return (
    <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: fluid(20, 26), color: colors.heading }}>
          {title}
        </Typography>
        <Chip label={badge} size="small" sx={{ bgcolor: colors.primary, color: '#fff', fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }} />
      </Box>
      <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 960 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: '#143066' }}>
              {[
                'Glass Block',
                'Actual Block Size¹',
                'Weight (lb)',
                'Installed Weight (lb/ft²)',
                'Pieces / sq. ft.',
                'U-Value² (BTU/hr·ft²·°F)',
                'R-Value² (hr·ft²·°F/BTU)',
                'Visible Light Trans.³ (%)',
                'Shading Coeff.⁴',
                'Sound S.T.C. (dB)',
                'Solar Heat Gain⁵ (%)',
                'Fire Rating (min)',
              ].map((col, idx) => (
                <TableCell
                  key={col}
                  align={idx <= 1 ? 'left' : 'center'}
                  sx={{
                    fontFamily: fonts.ui,
                    fontWeight: 700,
                    fontSize: 11.5,
                    color: idx === 0 ? '#ffd54f' : '#fff',
                    lineHeight: 1.25,
                    py: 1.25,
                    px: 1,
                    whiteSpace: idx <= 1 ? 'nowrap' : 'normal',
                  }}
                >
                  {col}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((r, i) => (
              <TableRow key={r.block} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12.5, color: colors.heading, whiteSpace: 'nowrap' }}>
                  {r.block}
                </TableCell>
                <TableCell sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.body, whiteSpace: 'nowrap' }}>
                  {r.actualSize}
                </TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.weightLb}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.installedWeight}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.piecesPerSqFt}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.uValue}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.rValue}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, color: colors.primary }}>{r.vlt}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.shadingCoeff}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.stc}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.shgc}</TableCell>
                <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700 }}>{r.fireRating}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid rgba(0,0,0,.08)', display: 'grid', gap: 0.4 }}>
        {footnotes.map((fn) => (
          <Typography key={fn} sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label, lineHeight: 1.4 }}>
            {fn}
          </Typography>
        ))}
      </Box>
    </Paper>
  );
}
