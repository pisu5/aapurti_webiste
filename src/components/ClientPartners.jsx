import React from "react";
import { Box, Container } from "@mui/material";
import { COLORS, FONTS } from "../styles/colors";
import sbig from "../assets/sbig.svg";
import fgi from "../assets/fgi.png";
import oicl from "../assets/oicl.jpg";
import bajaj from "../assets/bajaj.png";
import chola from "../assets/chola.png";
import dehaat from "../assets/DeHaat_Logo.png";
import nicl from "../assets/NICL_Logo.jpg";
import uiic from "../assets/United_India_Insurance.svg";
import kshema from "../assets/kshema.png";

// Show a logo only if that company has allowed it.
const CLIENTS = [
  { name: "SBI General Insurance", logo: sbig },
  { name: "Kshema General Insurance", logo: kshema },
  {
    name: "Bajaj General",
    logo: "https://www.bajajgeneralinsurance.com/content/dam/revampbagic/homepage/BGIL-logo.gif",
  },
  { name: "The Oriental Insurance Company", logo: oicl },
  { name: "United India Insurance", logo: uiic },
  { name: "National Insurance Company", logo: nicl },
  {
    name: "Reliance General Insurance",
    logo: "https://www.reliancegeneral.co.in/SiteAssets/MidLife/images/logo.webp",
  },
  { name: "DeHaat", logo: dehaat },
  {
    name: "Generali Central Insurance Company",
    logo: "	https://assets.generalicentralinsurance.com/strapi/logo_5c94a81270.svg",
  },
  { name: "Cholamandalam MS General Insurance", logo: chola },
];

export default function ClientPartners() {
  return (
    <Box
      component="section"
      aria-labelledby="clients-heading"
      sx={{
        py: { xs: 7, md: 10 },
        background: `linear-gradient(180deg, ${COLORS.surface} 0%, ${COLORS.brandGreenSoft} 100%)`,
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Box
            component="h2"
            id="clients-heading"
            sx={{
              fontFamily: FONTS.heading,
              fontSize: { xs: 28, md: 36 },
              color: COLORS.textPrimary,
              m: 0,
              mb: 1.5,
            }}
          >
            Trusted by insurers and agri-businesses
          </Box>
          <Box
            component="p"
            sx={{
              fontFamily: FONTS.body,
              fontSize: 17,
              lineHeight: 1.6,
              color: COLORS.textSecondary,
              maxWidth: 680,
              mx: "auto",
              my: 0,
            }}
          >
            We support crop insurance companies and agri-businesses with field
            surveys, crop cutting experiment monitoring and data quality checks
            across India.
          </Box>
        </Box>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(5, 1fr)" },
            gap: { xs: 2, md: 2.5 },
          }}
        >
          {CLIENTS.map((c) => (
            <Box
              component="li"
              key={c.name}
              sx={{
                display: "flex",
                flexDirection: "column",
                bgcolor: COLORS.white,
                border: `1px solid ${COLORS.borderLight}`,
                borderRadius: 3,
                overflow: "hidden",
                transition: "box-shadow .2s, transform .2s, border-color .2s",
                "&:hover": {
                  boxShadow: "0 10px 24px rgba(38,38,15,.1)",
                  transform: "translateY(-4px)",
                  borderColor: COLORS.accentPrimary,
                },
              }}
            >
              <Box
                sx={{
                  height: 96,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  p: 2,
                }}
              >
                <img
                  src={c.logo}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.closest("li").style.display = "none";
                  }}
                  style={{
                    maxHeight: 56,
                    maxWidth: "85%",
                    objectFit: "contain",
                  }}
                />
              </Box>
              <Box
                sx={{
                  mt: "auto",
                  px: 1.5,
                  py: 1.25,
                  bgcolor: COLORS.surface,
                  borderTop: `1px solid ${COLORS.borderLight}`,
                  textAlign: "center",
                  fontFamily: FONTS.body,
                  fontWeight: 600,
                  fontSize: 14,
                  lineHeight: 1.4,
                  color: COLORS.textPrimary,
                }}
              >
                {c.name}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          component="p"
          sx={{
            fontFamily: FONTS.body,
            fontSize: 15,
            color: COLORS.textMuted,
            textAlign: "center",
            mt: 5,
            mb: 0,
          }}
        >
          Large-scale field work with compliance-ready data and audited
          workflows.
        </Box>
      </Container>
    </Box>
  );
}
