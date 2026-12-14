import React from "react";
import { Box, Container } from "@mui/material";
import { COLORS, FONTS } from "../styles/colors";

export const text = { fontFamily: FONTS.body, color: COLORS.textSecondary, fontSize: 17, lineHeight: 1.65, m: 0 };
export const h3 = { fontFamily: FONTS.heading, color: COLORS.brandGreen, fontSize: 20, m: 0, mb: 1 };

export function Section({ title, intro, tint, children }) {
  return (
    <Box component="section" sx={{ bgcolor: tint ? COLORS.surface : COLORS.white, py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Box component="h2" sx={{ fontFamily: FONTS.heading, color: COLORS.textPrimary, fontSize: { xs: 28, md: 36 }, m: 0, mb: 2 }}>{title}</Box>
        {intro && <Box component="p" sx={{ ...text, maxWidth: 720, mb: 5 }}>{intro}</Box>}
        {children}
      </Container>
    </Box>
  );
}

// items: [{ title, text }]
export function List({ items, columns = 2 }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: `repeat(${columns}, 1fr)` }, gap: 4 }}>
      {items.map((i) => (
        <Box key={i.title} sx={{ borderTop: `3px solid ${COLORS.accentPrimary}`, pt: 2 }}>
          <Box component="h3" sx={h3}>{i.title}</Box>
          <Box component="p" sx={text}>{i.text}</Box>
        </Box>
      ))}
    </Box>
  );
}