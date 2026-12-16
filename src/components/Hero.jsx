import React from "react";
import { Box, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";
import video from "../assets/video.mp4";
import { COLORS, FONTS } from "../styles/colors";
import { COMPANY, CONTACT, CERTIFICATION } from "../data/siteContent";

const btn = {
  fontFamily: FONTS.body,
  textTransform: "none",
  fontWeight: 600,
  fontSize: 17,
  px: 4,
  py: 1.4,
  borderRadius: 1,
};
const FACTS = [
  ["Since 2019", "Working on PMFBY crop insurance"],
  ["11 states", "Field teams across India"],
  ["ISO/IEC 27001:2022", "Certified for information security"],
];

export default function Hero() {
  return (
    <>
      <Box
        component="section"
        sx={{
          position: "relative",
          minHeight: { xs: 600, md: "92vh" },
          pt: "64px",
          pb: { xs: 12, md: 14 },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        <Box
          component="video"
          src={video}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(38,38,15,.92), rgba(38,38,15,.7) 55%, rgba(38,38,15,.35))",
          }}
        />
        <Container
          maxWidth="lg"
          sx={{ position: "relative", color: COLORS.white }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 2,
              fontFamily: FONTS.body,
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: COLORS.accentPrimary,
            }}
          >
            <Box
              component="span"
              sx={{ width: 40, height: 3, bgcolor: COLORS.accentPrimary }}
            />{" "}
            Agri-business services
          </Box>
          <Box
            component="h1"
            sx={{
              fontFamily: FONTS.heading,
              fontSize: { xs: 36, sm: 46, md: 62 },
              lineHeight: 1.2,
              m: 0,
              mb: 3,
              maxWidth: 760,
            }}
          >
            {COMPANY.tagline}
          </Box>
          <Box
            component="p"
            sx={{
              fontFamily: FONTS.body,
              fontSize: { xs: 17, md: 20 },
              lineHeight: 1.65,
              maxWidth: 620,
              m: 0,
              mb: 5,
            }}
          >
            {COMPANY.intro}
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            <Button
              component={Link}
              to="/services"
              sx={{
                ...btn,
                bgcolor: COLORS.accentPrimary,
                color: COLORS.textPrimary,
                "&:hover": { bgcolor: COLORS.accentHover },
              }}
            >
              Our services
            </Button>
            <Button
              href={`mailto:${CONTACT.email}`}
              variant="outlined"
              sx={{
                ...btn,
                color: COLORS.white,
                borderColor: COLORS.white,
                "&:hover": {
                  borderColor: COLORS.accentPrimary,
                  color: COLORS.accentPrimary,
                },
              }}
            >
              Talk to our team
            </Button>
          </Box>
        </Container>
      </Box>

      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 2, mt: { xs: -8, md: -9 } }}
      >
        <Box
          component="ul"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            boxShadow: "0 24px 48px -20px rgba(38,38,15,.4)",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          {FACTS.map(([title, text], i) => (
            <Box
              component="li"
              key={title}
              sx={{
                p: 3.5,
                bgcolor: i === 1 ? COLORS.brandGreen : COLORS.white,
                color: i === 1 ? COLORS.white : COLORS.textPrimary,
                borderBottom: `4px solid ${COLORS.accentPrimary}`,
              }}
            >
              <Box
                sx={{
                  fontFamily: FONTS.heading,
                  fontWeight: 700,
                  fontSize: 24,
                }}
              >
                {title}
              </Box>
              <Box
                sx={{
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  mt: 0.5,
                  opacity: 0.85,
                }}
              >
                {text}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </>
  );
}
