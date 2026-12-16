import React from "react";
import { Box, Container } from "@mui/material";
import { Link } from "react-router-dom";
import {
  Sprout,
  ClipboardCheck,
  FileCheck,
  Leaf,
  Headset,
  ArrowRight,
} from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";
import { SERVICES } from "../data/siteContent";

// Same order as SERVICES in siteContent.js
const ICONS = [Sprout, ClipboardCheck, FileCheck, Leaf, Headset];
const LINKS = [
  "/services/cce",
  "/services/crop-surveys",
  "/services/pmfby-qc",
  "/services/crop-health",
  "/services",
];

export default function Services() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        bgcolor: COLORS.surface,
        py: { xs: 8, md: 12 },
        scrollMarginTop: 64,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 680,
            mx: "auto",
            mb: { xs: 5, md: 8 },
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.5,
              mb: 2,
              fontFamily: FONTS.body,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: COLORS.earthBrown,
            }}
          >
            <Box
              component="span"
              sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
            />{" "}
            What we do{" "}
            <Box
              component="span"
              sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
            />
          </Box>
          <Box
            component="h2"
            sx={{
              fontFamily: FONTS.heading,
              color: COLORS.textPrimary,
              fontSize: { xs: 28, md: 40 },
              lineHeight: 1.25,
              m: 0,
            }}
          >
            Our services for crop insurers
          </Box>
        </Box>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i] || Sprout;
            return (
              <Box component="li" key={s.title} sx={{ display: "flex" }}>
                <Box
                  component={Link}
                  to={LINKS[i] || "/services"}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    p: 4,
                    textDecoration: "none",
                    bgcolor: COLORS.white,
                    border: `1px solid ${COLORS.borderLight}`,
                    borderBottom: `4px solid ${COLORS.accentPrimary}`,
                    borderRadius: 2,
                    overflow: "hidden",
                    transition:
                      "transform .25s, background-color .25s, box-shadow .25s",
                    "&:hover, &:focus-visible": {
                      bgcolor: COLORS.brandGreen,
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 40px -16px rgba(38,38,15,.45)",
                    },
                    "&:hover .t, &:focus-visible .t": { color: COLORS.white },
                    "&:hover .b, &:focus-visible .b": {
                      color: COLORS.brandGreenSoft,
                    },
                    "&:hover .i, &:focus-visible .i": {
                      bgcolor: COLORS.accentPrimary,
                      color: COLORS.textPrimary,
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      top: 14,
                      right: 22,
                      fontFamily: FONTS.heading,
                      fontWeight: 700,
                      fontSize: 52,
                      color: COLORS.borderLight,
                      lineHeight: 1,
                    }}
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </Box>
                  <Box
                    className="i"
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      bgcolor: COLORS.brandGreenSoft,
                      color: COLORS.brandGreen,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 3,
                      transition: "all .25s",
                    }}
                  >
                    <Icon size={30} aria-hidden="true" />
                  </Box>
                  <Box
                    className="t"
                    component="h3"
                    sx={{
                      fontFamily: FONTS.heading,
                      color: COLORS.brandGreen,
                      fontSize: 22,
                      m: 0,
                      mb: 1.5,
                      transition: "color .25s",
                    }}
                  >
                    {s.title}
                  </Box>
                  <Box
                    className="b"
                    component="p"
                    sx={{
                      fontFamily: FONTS.body,
                      color: COLORS.textSecondary,
                      fontSize: 16.5,
                      lineHeight: 1.65,
                      m: 0,
                      mb: 3,
                      transition: "color .25s",
                    }}
                  >
                    {s.text}
                  </Box>
                  <Box
                    className="t"
                    sx={{
                      mt: "auto",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 1,
                      fontFamily: FONTS.body,
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                      transition: "color .25s",
                    }}
                  >
                    Learn more <ArrowRight size={18} aria-hidden="true" />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
