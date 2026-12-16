import React, { useState } from "react";
import { Box, Container } from "@mui/material";
import { Crown, Tractor, ShieldCheck, ChevronDown, MapPin } from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";

// Source: Aapurti company profile, organisation chart and manpower slides.
const CEO = {
  title: "CEO and Managing Director",
  text: "Central leadership, with governance, risk and compliance and the technology and data leads.",
};

const BRANCHES = [
  {
    id: "field",
    icon: Tractor,
    title: "Vice President, Field Operations",
    summary:
      "Runs CCEs, crop loss surveys, crop health monitoring and ground truthing.",
    lanes: [
      {
        name: "Field reporting line",
        levels: [
          {
            title: "State Heads",
            text: "With program managers, they plan and coordinate the work in each state.",
          },
          {
            title: "District Coordinators",
            text: "Run field operations in the district and support block supervisors.",
          },
          {
            title: "Tehsil Coordinators",
            text: "Coordinate teams at tehsil level and support the surveyors.",
          },
          {
            title: "Field Surveyors",
            text: "Do the ground work: CCEs, crop loss surveys, crop health monitoring and ground truthing.",
          },
        ],
      },
    ],
  },
  {
    id: "qcit",
    icon: ShieldCheck,
    title: "VP, Operations (QC and IT)",
    summary: "Leads quality control, audit and our in-house technology.",
    lanes: [
      {
        name: "Quality control",
        levels: [
          {
            title: "QC Managers",
            text: "Lead the quality and audit team: application scrutiny, data verification and field back-checks.",
          },
          {
            title: "QC Staff",
            text: "Check applications and survey data against the procedures.",
          },
        ],
      },
      {
        name: "Information technology",
        levels: [
          {
            title: "IT Managers",
            text: "Look after our in-house apps, dashboards and data systems.",
          },
          {
            title: "IT Team",
            text: "Give immediate technical support to field teams.",
          },
        ],
      },
    ],
  },
];

const eyebrow = {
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
};
const line = {
  content: '""',
  position: "absolute",
  bgcolor: COLORS.accentPrimary,
};

export default function OrgChart() {
  const [branchId, setBranchId] = useState("field");
  const [openKey, setOpenKey] = useState("0-0");
  const branch = BRANCHES.find((b) => b.id === branchId);

  const choose = (id) => {
    setBranchId(id);
    setOpenKey("0-0");
  };

  return (
    <Box
      component="section"
      aria-labelledby="org-heading"
      sx={{ bgcolor: COLORS.surface, py: { xs: 8, md: 12 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            maxWidth: 680,
            mx: "auto",
            mb: { xs: 5, md: 7 },
          }}
        >
          <Box sx={eyebrow}>
            <Box
              component="span"
              sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
            />{" "}
            Our organisation{" "}
            <Box
              component="span"
              sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
            />
          </Box>
          <Box
            component="h2"
            id="org-heading"
            sx={{
              fontFamily: FONTS.heading,
              color: COLORS.textPrimary,
              fontSize: { xs: 28, md: 40 },
              lineHeight: 1.25,
              m: 0,
              mb: 2,
            }}
          >
            Who is responsible for what
          </Box>
          <Box
            component="p"
            sx={{
              fontFamily: FONTS.body,
              color: COLORS.textSecondary,
              fontSize: 18,
              lineHeight: 1.65,
              m: 0,
            }}
          >
            A clear chain of command from leadership to the field. Choose a
            branch, then select a role to see what it does.
          </Box>
        </Box>

        {/* Top: CEO */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 460,
              p: 3,
              textAlign: "center",
              bgcolor: COLORS.brandGreen,
              color: COLORS.white,
              borderRadius: 2,
              borderBottom: `4px solid ${COLORS.accentPrimary}`,
              boxShadow: 3,
            }}
          >
            <Crown size={28} color={COLORS.accentPrimary} aria-hidden="true" />
            <Box sx={{ fontFamily: FONTS.heading, fontSize: 22, mt: 1 }}>
              {CEO.title}
            </Box>
            <Box
              sx={{
                fontFamily: FONTS.body,
                fontSize: 15,
                opacity: 0.85,
                mt: 0.5,
                lineHeight: 1.5,
              }}
            >
              {CEO.text}
            </Box>
          </Box>

          {/* Connector to the two branches */}
          <Box
            aria-hidden="true"
            sx={{ width: 2, height: 32, bgcolor: COLORS.accentPrimary }}
          />
          <Box
            role="group"
            aria-label="Choose a branch"
            sx={{
              position: "relative",
              width: "100%",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              columnGap: 3,
              rowGap: 3,
              "&::before": {
                ...line,
                display: { xs: "none", md: "block" },
                top: 0,
                left: "25%",
                right: "25%",
                height: 2,
              },
            }}
          >
            {BRANCHES.map((b) => {
              const on = b.id === branchId;
              const BIcon = b.icon;
              return (
                <Box
                  key={b.id}
                  sx={{
                    position: "relative",
                    pt: { md: 4 },
                    "&::before": {
                      ...line,
                      display: { xs: "none", md: "block" },
                      top: 0,
                      left: "50%",
                      width: 2,
                      height: 32,
                    },
                  }}
                >
                  <Box
                    component="button"
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(b.id)}
                    sx={{
                      all: "unset",
                      boxSizing: "border-box",
                      cursor: "pointer",
                      width: "100%",
                      display: "flex",
                      gap: 2,
                      alignItems: "center",
                      p: 3,
                      borderRadius: 2,
                      bgcolor: on ? COLORS.white : "rgba(255,255,255,.6)",
                      border: `2px solid ${on ? COLORS.brandGreen : COLORS.borderStrong}`,
                      boxShadow: on
                        ? "0 16px 32px -16px rgba(38,38,15,.4)"
                        : "none",
                      transition: "all .2s",
                      "&:hover": { borderColor: COLORS.brandGreen },
                      "&:focus-visible": {
                        outline: `3px solid ${COLORS.accentPrimary}`,
                        outlineOffset: 2,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: on
                          ? COLORS.accentPrimary
                          : COLORS.brandGreenSoft,
                        color: on ? COLORS.textPrimary : COLORS.brandGreen,
                      }}
                    >
                      <BIcon size={28} aria-hidden="true" />
                    </Box>
                    <Box sx={{ textAlign: "left" }}>
                      <Box
                        sx={{
                          fontFamily: FONTS.heading,
                          fontSize: 20,
                          color: COLORS.brandGreen,
                          lineHeight: 1.3,
                        }}
                      >
                        {b.title}
                      </Box>
                      <Box
                        sx={{
                          fontFamily: FONTS.body,
                          fontSize: 15,
                          color: COLORS.textSecondary,
                          mt: 0.5,
                          lineHeight: 1.5,
                        }}
                      >
                        {b.summary}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Lanes for the chosen branch */}
        <Box
          key={branch.id}
          sx={{
            mt: 5,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: branch.lanes.length > 1 ? "1fr 1fr" : "1fr",
            },
            gap: 4,
            animation: "orgIn .35s ease",
            "@keyframes orgIn": {
              from: { opacity: 0, transform: "translateY(10px)" },
              to: { opacity: 1, transform: "none" },
            },
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          }}
        >
          {branch.lanes.map((lane, li) => (
            <Box
              key={lane.name}
              sx={{
                bgcolor: COLORS.white,
                border: `1px solid ${COLORS.borderLight}`,
                borderRadius: 3,
                p: { xs: 2.5, md: 4 },
              }}
            >
              <Box
                sx={{
                  fontFamily: FONTS.body,
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: COLORS.earthBrown,
                  mb: 2.5,
                }}
              >
                {lane.name}
              </Box>
              <Box
                component="ol"
                sx={{
                  listStyle: "none",
                  p: 0,
                  m: 0,
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: `repeat(${lane.levels.length}, 1fr)`,
                  },
                  gap: 2,
                }}
              >
                {lane.levels.map((lv, i) => {
                  const key = `${li}-${i}`;
                  const open = openKey === key;
                  return (
                    <Box
                      component="li"
                      key={lv.title}
                      sx={{
                        position: "relative",
                        "&:not(:last-child)::after": {
                          content: '""',
                          position: "absolute",
                          bgcolor: COLORS.accentPrimary,
                          left: { xs: "50%", md: "100%" },
                          top: { xs: "100%", md: "28px" },
                          width: { xs: 2, md: 16 },
                          height: { xs: 16, md: 2 },
                        },
                      }}
                    >
                      <Box
                        component="button"
                        type="button"
                        aria-expanded={open}
                        aria-controls={`level-${branch.id}-${key}`}
                        onClick={() => setOpenKey(open ? "" : key)}
                        sx={{
                          all: "unset",
                          boxSizing: "border-box",
                          cursor: "pointer",
                          width: "100%",
                          p: 2,
                          borderRadius: 2,
                          bgcolor: open ? COLORS.brandGreen : COLORS.surface,
                          color: open ? COLORS.white : COLORS.textPrimary,
                          border: `1px solid ${open ? COLORS.brandGreen : COLORS.borderLight}`,
                          transition: "all .2s",
                          "&:hover": { borderColor: COLORS.brandGreen },
                          "&:focus-visible": {
                            outline: `3px solid ${COLORS.accentPrimary}`,
                            outlineOffset: 2,
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: "50%",
                              bgcolor: COLORS.accentPrimary,
                              color: COLORS.textPrimary,
                              fontFamily: FONTS.heading,
                              fontWeight: 700,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {i + 1}
                          </Box>
                          <Box
                            sx={{
                              flex: 1,
                              fontFamily: FONTS.heading,
                              fontSize: 18,
                              lineHeight: 1.3,
                            }}
                          >
                            {lv.title}
                          </Box>
                          <ChevronDown
                            size={20}
                            aria-hidden="true"
                            style={{
                              transform: open ? "rotate(180deg)" : "none",
                              transition: "transform .2s",
                              flexShrink: 0,
                            }}
                          />
                        </Box>
                        {open && (
                          <Box
                            id={`level-${branch.id}-${key}`}
                            sx={{
                              mt: 1.5,
                              fontFamily: FONTS.body,
                              fontSize: 15.5,
                              lineHeight: 1.6,
                              opacity: 0.95,
                            }}
                          >
                            {lv.text}
                          </Box>
                        )}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: 4,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1,
            fontFamily: FONTS.body,
            fontSize: 15,
            color: COLORS.textMuted,
          }}
        >
          <MapPin size={18} color={COLORS.brandGreen} aria-hidden="true" /> Head
          office: Gwalior, Madhya Pradesh
        </Box>
      </Container>
    </Box>
  );
}
