'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import SearchRounded from '@mui/icons-material/SearchRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import ProductLineSection from '@/components/ui/ProductLineSection';
import {
  basicLine,
  decoblocLine,
  designLine,
  doricLine,
  fancyPatterns,
  highPerformance,
  imperialLine,
  imperialSeries,
  lightWiseLine,
  myMiniGlassLine,
  paversOrbisLine,
  preAssembledLine,
  solidGlassBrick,
} from '@/data/content';
import { colors, fonts } from '@/theme/tokens';

function SeriesPicker() {
  const [series, setSeries] = useState(imperialSeries[0]);
  return (
    <Box data-reveal="up" sx={{ display: 'flex', alignItems: 'center', bgcolor: '#fff', width: { xs: '100%', md: 394 }, height: 53, pl: 1, pr: 2 }}>
      <Select
        value={series}
        onChange={(e) => setSeries(e.target.value)}
        variant="standard"
        disableUnderline
        IconComponent={KeyboardArrowDownRounded}
        inputProps={{ 'aria-label': 'Imperial line series' }}
        sx={{ flex: 1, fontFamily: fonts.ui, fontSize: 18, color: colors.muted, '& .MuiSelect-select': { pl: 2, py: 1 } }}
        MenuProps={{ slotProps: { paper: { sx: { borderRadius: 0 } } } }}
      >
        {imperialSeries.map((s) => (
          <MenuItem key={s} value={s} sx={{ fontFamily: fonts.ui }}>
            {s}
          </MenuItem>
        ))}
      </Select>
      <SearchRounded sx={{ color: colors.muted, fontSize: 28 }} />
    </Box>
  );
}

export default function Products() {
  return (
    <Box id="products">
      <ProductLineSection
        {...highPerformance}
        band="grey"
        card="white"
        framedImage
        ctaHref="/products/high-performance"
        ctaLabel="Explore High Performance Line & Data"
      />
      <ProductLineSection
        {...solidGlassBrick}
        band="white"
        card="grey"
        framedImage
        ctaHref="/products/high-performance#solid-glass-brick"
        ctaLabel="View Solid Glass Brick Specs & Data"
      />
      <ProductLineSection {...fancyPatterns} band="grey" card="white" />
      <ProductLineSection
        {...imperialLine}
        band="white"
        card="grey"
        align="left"
        framedImage
        aside={<SeriesPicker />}
        ctaHref="/products/imperial-line"
        ctaLabel="Explore Full Imperial Line & 3D Visualizer"
      />
      <ProductLineSection
        {...basicLine}
        band="grey"
        card="white"
        framedImage
        ctaHref="/products/basic-line"
        ctaLabel="Explore Full Basic Line & Data"
      />
      <ProductLineSection
        {...designLine}
        band="white"
        card="grey"
        framedImage
        ctaHref="/products/design-line"
        ctaLabel="Explore Design Line (Pegasus & Mendini)"
      />
      <ProductLineSection
        {...doricLine}
        band="grey"
        card="white"
        framedImage
        ctaHref="/products/doric"
        ctaLabel="Explore Doric Collection (Q19 & Q30)"
      />
      <ProductLineSection
        {...myMiniGlassLine}
        band="white"
        card="grey"
        framedImage
        ctaHref="/products/myminiglass"
        ctaLabel="Explore MYMINIGLASS™ (7 Types & Data)"
      />
      <ProductLineSection
        {...paversOrbisLine}
        band="grey"
        card="white"
        framedImage
        ctaHref="/products/pavers-orbis"
        ctaLabel="Explore Horizontal Pavers & Orbis"
      />
      <ProductLineSection
        {...lightWiseLine}
        band="white"
        card="grey"
        framedImage
        ctaHref="/products/lightwise-systems"
        ctaLabel="Explore Hurricane, Tornado, Blast & Security"
      />
      <ProductLineSection
        {...preAssembledLine}
        band="grey"
        card="white"
        framedImage
        ctaHref="/products/pre-assembled"
        ctaLabel="Explore Pre-Assembled Glass Block For Windows"
      />
      <ProductLineSection
        {...decoblocLine}
        band="white"
        card="grey"
        framedImage
        ctaHref="/products/decobloc"
        ctaLabel="Explore DECOBLOC™ Crafting Blocks"
      />
    </Box>
  );
}
