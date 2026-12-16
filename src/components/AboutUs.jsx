import React from "react";
import { Box, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";
import field from "../assets/field_survey.jpg";
import cce from "../assets/cce.webp";

const POINTS = [
  "Trained field teams in PMFBY procedures",
  "Our own mobile apps with geo-tagged evidence",
  "Quality checks before every report",
  "ISO/IEC 27001:2022 certified for enrollment QC",
];

export default function HomeAbout() {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: COLORS.white,
        pt: { xs: 8, md: 12 },
        pb: { xs: 8, md: 12 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 7, md: 10 },
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            pb: { xs: 6, md: 8 },
            pr: { xs: 4, md: 8 },
          }}
        >
          <Box
            component="img"
            src={field}
            alt="Aapurti team surveying a field"
            sx={{
              width: "100%",
              height: { xs: 320, md: 460 },
              objectFit: "cover",
              borderRadius: 2,
              display: "block",
            }}
          />
          <Box
            component="img"
            src={cce}
            alt="Crop cutting experiment"
            sx={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: { xs: "55%", md: "52%" },
              height: { xs: 150, md: 210 },
              objectFit: "cover",
              borderRadius: 2,
              border: `8px solid ${COLORS.white}`,
              boxShadow: 3,
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 24,
              left: -8,
              bgcolor: COLORS.accentPrimary,
              color: COLORS.textPrimary,
              px: 3,
              py: 2,
              borderRadius: 1,
              textAlign: "center",
              boxShadow: 3,
            }}
          >
            <Box
              sx={{
                fontFamily: FONTS.heading,
                fontWeight: 700,
                fontSize: 34,
                lineHeight: 1,
              }}
            >
              7+
            </Box>
            <Box sx={{ fontFamily: FONTS.body, fontWeight: 600, fontSize: 14 }}>
              years of experience
            </Box>
          </Box>
        </Box>

        <div>
          <Box
            sx={{
              display: "flex",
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
            About Aapurti
          </Box>
          <Box
            component="h2"
            sx={{
              fontFamily: FONTS.heading,
              color: COLORS.textPrimary,
              fontSize: { xs: 28, md: 40 },
              lineHeight: 1.25,
              m: 0,
              mb: 2.5,
            }}
          >
            Field operations insurers can rely on
          </Box>
          <Box
            component="p"
            sx={{
              fontFamily: FONTS.body,
              color: COLORS.textSecondary,
              fontSize: 18,
              lineHeight: 1.7,
              m: 0,
              mb: 3,
            }}
          >
            Since March 2019 we have supported crop insurance companies with
            crop cutting experiment monitoring, loss surveys and enrollment data
            checks, from our head office in Gwalior to field teams across 11
            states.
          </Box>
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              p: 0,
              m: 0,
              mb: 4,
              display: "grid",
              gap: 1.5,
            }}
          >
            {POINTS.map((p) => (
              <Box
                component="li"
                key={p}
                sx={{
                  display: "flex",
                  gap: 1.5,
                  alignItems: "center",
                  fontFamily: FONTS.body,
                  fontSize: 17,
                  color: COLORS.textPrimary,
                }}
              >
                <Box
                  sx={{
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    bgcolor: COLORS.brandGreen,
                    color: COLORS.white,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Check size={16} aria-hidden="true" />
                </Box>
                {p}
              </Box>
            ))}
          </Box>
          <Button
            component={Link}
            to="/about"
            sx={{
              fontFamily: FONTS.body,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 17,
              px: 4,
              py: 1.4,
              borderRadius: 1,
              bgcolor: COLORS.brandGreen,
              color: COLORS.white,
              "&:hover": { bgcolor: COLORS.textPrimary },
            }}
          >
            More about us
          </Button>
        </div>
      </Container>
    </Box>
  );
}
