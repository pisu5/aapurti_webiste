import React from "react";
import { Box, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { COLORS, FONTS } from "../styles/colors";
import { CONTACT } from "../data/siteContent";
import field from "../assets/field_survey.jpg";

export default function CtaBanner() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        py: { xs: 8, md: 12 },
        backgroundImage: `url(${field})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: { md: "fixed" },
        color: COLORS.white,
        textAlign: "center",
      }}
    >
      <Box
        sx={{ position: "absolute", inset: 0, bgcolor: "rgba(52,52,22,.88)" }}
      />
      <Container maxWidth="md" sx={{ position: "relative" }}>
        <Box
          component="h2"
          sx={{
            fontFamily: FONTS.heading,
            fontSize: { xs: 28, md: 42 },
            lineHeight: 1.3,
            m: 0,
            mb: 2,
          }}
        >
          Need field surveys or data checks for your crop insurance programme?
        </Box>
        <Box
          component="p"
          sx={{
            fontFamily: FONTS.body,
            fontSize: 18,
            lineHeight: 1.65,
            m: 0,
            mb: 4,
            opacity: 0.9,
          }}
        >
          Tell us the state, season and service. Our team will get back to you.
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Button
            href={`mailto:${CONTACT.email}`}
            sx={{
              fontFamily: FONTS.body,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 17,
              px: 4,
              py: 1.4,
              borderRadius: 1,
              bgcolor: COLORS.accentPrimary,
              color: COLORS.textPrimary,
              "&:hover": { bgcolor: COLORS.accentHover },
            }}
          >
            Email us
          </Button>
          <Button
            component={Link}
            to="/services"
            variant="outlined"
            sx={{
              fontFamily: FONTS.body,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 17,
              px: 4,
              py: 1.4,
              borderRadius: 1,
              color: COLORS.white,
              borderColor: COLORS.white,
            }}
          >
            View services
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
