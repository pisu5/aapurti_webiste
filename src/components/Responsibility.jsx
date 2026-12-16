import React, { useState, useRef } from "react";
import { Box, Container } from "@mui/material";
import { History, Users, Cpu, ShieldCheck, ArrowRight } from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";
import { CERTIFICATION } from "../data/siteContent";

// All content comes from the Aapurti company presentations.
const PILLARS = [
  {
    id: "experience",
    icon: History,
    label: "Experience",
    short: "Since March 2019",
    figure: "7+ years",
    figureNote: "of focused PMFBY work",
    lead: "Continuous crop insurance implementation across Kharif and Rabi seasons, in 11 key agricultural states.",
    facts: [
      ["1,74,000+", "CCEs co-witnessed"],
      ["5,47,000+", "Crop loss surveys completed"],
      ["1.57 Cr+", "Applications audited"],
      [
        "Plot to report",
        "Active vigilance from plot selection until the CCE is conducted",
      ],
    ],
  },
  {
    id: "manpower",
    icon: Users,
    label: "Manpower",
    short: "Trained, accountable teams",
    figure: "Block level",
    figureNote: "presence for insurer projects",
    lead: "Qualified people trained in PMFBY SOPs, working in a clear chain from state heads to field surveyors.",
    facts: [
      [
        "Clear structure",
        "State heads, program managers, district coordinators, block supervisors and surveyors",
      ],
      [
        "Independent audit",
        "A separate team for application scrutiny and field back-checks",
      ],
      [
        "Central helpdesk",
        "Farmer grievances recorded and tracked until resolved",
      ],
      [
        "Local languages",
        "Teams who can speak with farmers and read local documents",
      ],
    ],
  },
  {
    id: "technology",
    icon: Cpu,
    label: "Technology",
    short: "Built by our own team",
    figure: "5+ years",
    figureNote: "of our own platform in the field",
    lead: "Field apps developed in-house, so we can support teams quickly and keep control of the data.",
    facts: [
      [
        "Online and offline",
        "Data is captured in remote areas and syncs automatically",
      ],
      [
        "Automatic geo-tagging",
        "Location is captured by the app, which prevents spoofing",
      ],
      [
        "Purpose-built apps",
        "Separate apps for CCEs, surveys, QC, crop health and verification",
      ],
      ["Live dashboards", "Insurers can follow progress as the work happens"],
    ],
  },
  {
    id: "security",
    icon: ShieldCheck,
    label: "Quality and security",
    short: "Checked at every step",
    figure: "ISO 27001",
    figureNote: "certified, version 2022",
    lead: "Controls that make every record traceable to a person, a device and a review.",
    facts: [
      ["One user, one device", "Every entry has a clear owner"],
      [
        "QC and fraud teams",
        "Dedicated people review surveys and look for irregularities",
      ],
      ["Role-based access", "Each person sees only their own workspace"],
      ["DPDP Act, 2023", "Data handling practices aligned with the Act"],
    ],
  },
];

export default function Responsibility() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const current = PILLARS[active];
  const Icon = current.icon;

  const move = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + PILLARS.length) % PILLARS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <Box
      component="section"
      aria-labelledby="trust-heading"
      sx={{ bgcolor: COLORS.surface, py: { xs: 7, md: 11 } }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
            gap: { xs: 2, md: 8 },
            alignItems: "end",
            mb: { xs: 4, md: 6 },
          }}
        >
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
              Why insurers trust us
            </Box>
            <Box
              component="h2"
              id="trust-heading"
              sx={{
                fontFamily: FONTS.heading,
                color: COLORS.textPrimary,
                fontSize: { xs: 28, md: 40 },
                lineHeight: 1.25,
                m: 0,
              }}
            >
              A partner that takes responsibility seriously
            </Box>
          </div>
          <Box
            component="p"
            sx={{
              fontFamily: FONTS.body,
              color: COLORS.textSecondary,
              fontSize: 18,
              lineHeight: 1.7,
              m: 0,
            }}
          >
            Crop insurance depends on accurate field data. Every record we
            deliver comes from a trained person, a registered device and a
            checked process.
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
            bgcolor: COLORS.white,
            border: `1px solid ${COLORS.borderStrong}`,
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 24px 48px -24px rgba(38,38,15,.25)",
          }}
        >
          {/* Menu: left column on desktop, scrolling row on phones */}
          <Box
            role="tablist"
            aria-label="Why insurers trust Aapurti"
            aria-orientation="vertical"
            onKeyDown={move}
            sx={{
              bgcolor: COLORS.brandGreen,
              display: "flex",
              flexDirection: { xs: "row", md: "column" },
              overflowX: { xs: "auto", md: "visible" },
            }}
          >
            {PILLARS.map((p, i) => {
              const on = i === active;
              const TabIcon = p.icon;
              return (
                <Box
                  key={p.id}
                  component="button"
                  type="button"
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-selected={on}
                  aria-controls="trust-panel"
                  tabIndex={on ? 0 : -1}
                  ref={(el) => (tabs.current[i] = el)}
                  onClick={() => setActive(i)}
                  sx={{
                    all: "unset",
                    boxSizing: "border-box",
                    cursor: "pointer",
                    flex: { xs: "0 0 auto", md: 1 },
                    minWidth: { xs: 170, md: 0 },
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    px: 3,
                    py: { xs: 2, md: 3 },
                    color: COLORS.white,
                    bgcolor: on ? "rgba(255,255,255,.14)" : "transparent",
                    borderLeft: {
                      md: `5px solid ${on ? COLORS.accentPrimary : "transparent"}`,
                    },
                    borderBottom: {
                      xs: `4px solid ${on ? COLORS.accentPrimary : "transparent"}`,
                      md: "1px solid rgba(255,255,255,.15)",
                    },
                    transition: "background-color .2s",
                    "&:hover": { bgcolor: "rgba(255,255,255,.1)" },
                    "&:focus-visible": {
                      outline: `3px solid ${COLORS.accentPrimary}`,
                      outlineOffset: -3,
                    },
                  }}
                >
                  <TabIcon
                    size={26}
                    color={on ? COLORS.accentPrimary : COLORS.white}
                    aria-hidden="true"
                    style={{ flexShrink: 0 }}
                  />
                  <Box>
                    <Box
                      sx={{
                        fontFamily: FONTS.heading,
                        fontSize: 18,
                        lineHeight: 1.3,
                      }}
                    >
                      {p.label}
                    </Box>
                    <Box
                      sx={{
                        display: { xs: "none", md: "block" },
                        fontFamily: FONTS.body,
                        fontSize: 14,
                        opacity: 0.8,
                        mt: 0.5,
                      }}
                    >
                      {p.short}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Detail panel */}
          <Box
            role="tabpanel"
            id="trust-panel"
            aria-labelledby={`tab-${current.id}`}
            key={current.id}
            sx={{
              p: { xs: 3, md: 6 },
              animation: "fadeIn .35s ease",
              "@keyframes fadeIn": {
                from: { opacity: 0, transform: "translateY(8px)" },
                to: { opacity: 1, transform: "none" },
              },
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                justifyContent: "space-between",
                gap: 3,
                mb: 4,
              }}
            >
              <Box sx={{ maxWidth: 520 }}>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: 2,
                    bgcolor: COLORS.brandGreenSoft,
                    color: COLORS.brandGreen,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  <Icon size={28} aria-hidden="true" />
                </Box>
                <Box
                  component="h3"
                  sx={{
                    fontFamily: FONTS.heading,
                    color: COLORS.brandGreen,
                    fontSize: { xs: 24, md: 30 },
                    lineHeight: 1.3,
                    m: 0,
                    mb: 1.5,
                  }}
                >
                  {current.label}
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
                  {current.lead}
                </Box>
              </Box>
              <Box
                sx={{
                  alignSelf: "flex-start",
                  textAlign: { sm: "right" },
                  borderLeft: {
                    xs: `4px solid ${COLORS.accentPrimary}`,
                    sm: "none",
                  },
                  pl: { xs: 2, sm: 0 },
                }}
              >
                <Box
                  sx={{
                    fontFamily: FONTS.heading,
                    fontWeight: 700,
                    color: COLORS.textPrimary,
                    fontSize: { xs: 30, md: 38 },
                    lineHeight: 1.1,
                  }}
                >
                  {current.figure}
                </Box>
                <Box
                  sx={{
                    fontFamily: FONTS.body,
                    color: COLORS.textMuted,
                    fontSize: 15,
                    mt: 0.5,
                  }}
                >
                  {current.figureNote}
                </Box>
              </Box>
            </Box>

            <Box
              component="dl"
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2.5,
                m: 0,
              }}
            >
              {current.facts.map(([title, text]) => (
                <Box
                  key={title}
                  sx={{
                    p: 2.5,
                    bgcolor: COLORS.surface,
                    border: `1px solid ${COLORS.borderLight}`,
                    borderLeft: `4px solid ${COLORS.accentPrimary}`,
                    borderRadius: 2,
                  }}
                >
                  <Box
                    component="dt"
                    sx={{
                      fontFamily: FONTS.heading,
                      fontWeight: 700,
                      color: COLORS.textPrimary,
                      fontSize: 19,
                      lineHeight: 1.35,
                    }}
                  >
                    {title}
                  </Box>
                  <Box
                    component="dd"
                    sx={{
                      m: 0,
                      mt: 0.75,
                      fontFamily: FONTS.body,
                      color: COLORS.textSecondary,
                      fontSize: 16,
                      lineHeight: 1.6,
                    }}
                  >
                    {text}
                  </Box>
                </Box>
              ))}
            </Box>

            {current.id === "security" && (
              <Box
                sx={{
                  mt: 3,
                  p: 2.5,
                  borderRadius: 2,
                  bgcolor: COLORS.brandGreenSoft,
                  fontFamily: FONTS.body,
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: COLORS.textPrimary,
                }}
              >
                <strong>{CERTIFICATION.title}.</strong> Certificate{" "}
                {CERTIFICATION.number}, valid until {CERTIFICATION.validTill}.
                Scope: {CERTIFICATION.scope}.
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
          <Box
            component="a"
            href="/about"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontFamily: FONTS.body,
              fontWeight: 600,
              color: COLORS.brandGreen,
              textDecoration: "none",
              "&:hover": { textDecoration: "underline" },
            }}
          >
            More about our company <ArrowRight size={18} aria-hidden="true" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
