import React, { useState } from "react";
import { Box, Container, Button } from "@mui/material";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  MapPin,
  Camera,
  ShieldCheck,
  FileCheck,
  WifiOff,
  Smartphone,
  Search,
  MessageCircle,
  Check,
} from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";
import CtaBanner from "../components/CtaBanner";
import field from "../assets/field_survey.jpg";
import team from "../assets/team.jpg";
import cce from "../assets/cce.webp";

/* Content comes from the Aapurti company presentations. Items marked CONFIRM should be checked. */
const FACTS = [
  ["5,47,000+", "Surveys completed"],
  ["11", "States"],
  ["Since 2019", "PMFBY experience"],
  ["Online + offline", "In-house survey apps"],
];

const TYPES = [
  {
    id: "local",
    label: "Localised calamity",
    image: field,
    lead: "Assessment of crop damage from local events, so that claims can be settled on evidence.",
    covers:
      "Hailstorm, landslide, inundation, cloud burst and natural fire, as defined under PMFBY guidelines.", // CONFIRM wording against the current guidelines
    points: [
      "Plots verified on the ground by a trained surveyor",
      "Location captured automatically by the app",
      "Photo and video evidence attached to each survey",
      "Form 2 checked by our QC team before submission",
    ],
  },
  {
    id: "ph",
    label: "Post-harvest loss",
    image: cce,
    lead: "Assessment of losses to harvested crop that is drying in the field.",
    covers:
      "Crop cut and left to dry that is damaged by cyclone, cyclonic rain or unseasonal rain, within the period set by PMFBY guidelines.", // CONFIRM wording against the current guidelines
    points: [
      "Surveys assigned with a scientific method",
      "Geo-tagged verification of each plot",
      "Evidence captured even where there is no network",
      "Timely signature and Form 2 submission",
    ],
  },
];

const STEPS = [
  {
    icon: ClipboardList,
    title: "Assign",
    lead: "Surveys are planned and given to surveyors using a scientific assignment method.",
    points: [
      "Work follows PMFBY procedures",
      "Teams can be brought in from other districts or states when needed",
    ],
  },
  {
    icon: MapPin,
    title: "Verify",
    lead: "Surveyors visit the plot and confirm it on the ground.",
    points: [
      "Geo-tagged verification of every plot",
      "One user, one device, so each survey has an owner",
    ],
  },
  {
    icon: Camera,
    title: "Capture",
    lead: "Photos, videos and observations are recorded in the survey app.",
    points: [
      "Latitude and longitude captured automatically",
      "Works offline and syncs when the network returns",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Check",
    lead: "Our own teams review the work before it goes to the insurer.",
    points: [
      "Dedicated QC and audit team for surveys",
      "QC of Form 2 before submission",
      "Fraud detection and surveillance team",
    ],
  },
  {
    icon: FileCheck,
    title: "Report",
    lead: "Insurers receive summaries they can act on.",
    points: [
      "Insurer-ready summaries, shared quickly over WhatsApp",
      "Live dashboards to follow progress",
    ],
  },
];

const FEATURES = [
  [
    MapPin,
    "Geo-tagged plots",
    "Location is captured by the app, which prevents spoofing.",
  ],
  [
    WifiOff,
    "Offline capture",
    "Data is recorded in remote areas and synced automatically.",
  ],
  [Smartphone, "One user, one device", "Clear accountability for every entry."],
  [Search, "Fraud surveillance", "A dedicated team looks for irregularities."],
  [
    ShieldCheck,
    "QC before submission",
    "Forms are checked by an independent QC team.",
  ],
  [
    MessageCircle,
    "Rapid reporting",
    "Summaries can be shared with insurers over WhatsApp.",
  ],
];

const Label = ({ children, light, center }) => (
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
      color: light ? COLORS.accentPrimary : COLORS.earthBrown,
      justifyContent: center ? "center" : "flex-start",
    }}
  >
    <Box
      component="span"
      sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
    />{" "}
    {children}
  </Box>
);
const h2 = {
  fontFamily: FONTS.heading,
  color: COLORS.textPrimary,
  fontSize: { xs: 28, md: 38 },
  lineHeight: 1.25,
  m: 0,
  mb: 2,
};
const body = {
  fontFamily: FONTS.body,
  color: COLORS.textSecondary,
  fontSize: 18,
  lineHeight: 1.65,
  m: 0,
};
const focus = {
  "&:focus-visible": {
    outline: `3px solid ${COLORS.accentPrimary}`,
    outlineOffset: 2,
  },
};

function Checks({ items, light }) {
  return (
    <Box
      component="ul"
      sx={{ listStyle: "none", p: 0, m: 0, display: "grid", gap: 1.5 }}
    >
      {items.map((p) => (
        <Box
          component="li"
          key={p}
          sx={{
            display: "flex",
            gap: 1.5,
            alignItems: "flex-start",
            fontFamily: FONTS.body,
            fontSize: 17,
            lineHeight: 1.5,
            color: light ? COLORS.white : COLORS.textPrimary,
          }}
        >
          <Box
            sx={{
              width: 24,
              height: 24,
              mt: "2px",
              borderRadius: "50%",
              flexShrink: 0,
              bgcolor: COLORS.accentPrimary,
              color: COLORS.textPrimary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Check size={15} aria-hidden="true" />
          </Box>
          {p}
        </Box>
      ))}
    </Box>
  );
}

export default function CropSurveyPage() {
  const [typeId, setTypeId] = useState("local");
  const [step, setStep] = useState(0);
  const type = TYPES.find((t) => t.id === typeId);
  const current = STEPS[step];
  const StepIcon = current.icon;

  return (
    <main>
      {/* HERO */}
      <Box
        sx={{
          position: "relative",
          pt: { xs: 14, md: 18 },
          pb: { xs: 14, md: 16 },
          color: COLORS.white,
          backgroundImage: `url(${field})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(38,38,15,.94), rgba(38,38,15,.75) 60%, rgba(38,38,15,.5))",
          }}
        />
        <Container maxWidth="lg" sx={{ position: "relative" }}>
          <Label light>Crop loss surveys</Label>
          <Box
            component="h1"
            sx={{
              fontFamily: FONTS.heading,
              fontSize: { xs: 34, md: 56 },
              lineHeight: 1.2,
              m: 0,
              mb: 3,
              maxWidth: 760,
            }}
          >
            Field surveys insurers can trust
          </Box>
          <Box
            component="p"
            sx={{
              ...body,
              color: COLORS.white,
              fontSize: { xs: 17, md: 20 },
              maxWidth: 640,
              mb: 5,
            }}
          >
            We carry out localised calamity and post-harvest loss surveys with
            geo-tagged evidence, trained surveyors and a quality check on every
            form before it is submitted.
          </Box>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            <Button
              href="#survey-types"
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
              Explore survey types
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
              All services
            </Button>
          </Box>
        </Container>
      </Box>

      {/* FACTS */}
      <Container
        maxWidth="lg"
        sx={{ position: "relative", zIndex: 2, mt: { xs: -7, md: -8 } }}
      >
        <Box
          component="ul"
          sx={{
            listStyle: "none",
            m: 0,
            p: 0,
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
            bgcolor: COLORS.white,
            borderRadius: 2,
            borderBottom: `4px solid ${COLORS.accentPrimary}`,
            boxShadow: "0 24px 48px -20px rgba(38,38,15,.4)",
          }}
        >
          {FACTS.map(([v, l], i) => (
            <Box
              component="li"
              key={l}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                textAlign: "center",
                borderLeft: {
                  md: i ? `1px solid ${COLORS.borderLight}` : "none",
                },
              }}
            >
              <Box
                sx={{
                  fontFamily: FONTS.heading,
                  fontWeight: 700,
                  color: COLORS.brandGreen,
                  fontSize: { xs: 22, md: 28 },
                }}
              >
                {v}
              </Box>
              <Box
                sx={{
                  fontFamily: FONTS.body,
                  color: COLORS.textMuted,
                  fontSize: 15,
                  mt: 0.5,
                }}
              >
                {l}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>

      {/* SURVEY TYPES */}
      <Box
        id="survey-types"
        component="section"
        sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 64 }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 680, mb: 5 }}>
            <Label>Survey types</Label>
            <Box component="h2" sx={h2}>
              Two kinds of loss survey
            </Box>
            <Box component="p" sx={body}>
              Choose a type to see what it covers and how we do it.
            </Box>
          </Box>
          <Box
            role="tablist"
            aria-label="Survey type"
            sx={{
              display: "inline-flex",
              p: 0.75,
              mb: 4,
              bgcolor: COLORS.surfaceMuted,
              borderRadius: 2,
              maxWidth: "100%",
            }}
          >
            {TYPES.map((t) => (
              <Box
                key={t.id}
                component="button"
                type="button"
                role="tab"
                aria-selected={t.id === typeId}
                onClick={() => setTypeId(t.id)}
                sx={{
                  all: "unset",
                  cursor: "pointer",
                  boxSizing: "border-box",
                  px: { xs: 2, md: 4 },
                  py: 1.5,
                  borderRadius: 1.5,
                  fontFamily: FONTS.body,
                  fontWeight: 600,
                  fontSize: { xs: 15, md: 17 },
                  textAlign: "center",
                  bgcolor: t.id === typeId ? COLORS.brandGreen : "transparent",
                  color: t.id === typeId ? COLORS.white : COLORS.textSecondary,
                  transition: "all .2s",
                  ...focus,
                }}
              >
                {t.label}
              </Box>
            ))}
          </Box>
          <Box
            key={type.id}
            role="tabpanel"
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 4, md: 8 },
              alignItems: "center",
              animation: "svIn .35s ease",
              "@keyframes svIn": {
                from: { opacity: 0, transform: "translateY(10px)" },
                to: { opacity: 1, transform: "none" },
              },
              "@media (prefers-reduced-motion: reduce)": { animation: "none" },
            }}
          >
            <Box
              component="img"
              src={type.image}
              alt={`${type.label} survey in the field`}
              sx={{
                width: "100%",
                height: { xs: 260, md: 400 },
                objectFit: "cover",
                borderRadius: 2,
                boxShadow: 3,
              }}
            />
            <div>
              <Box
                component="p"
                sx={{ ...body, color: COLORS.textPrimary, fontSize: 20, mb: 2 }}
              >
                {type.lead}
              </Box>
              <Box
                component="p"
                sx={{
                  ...body,
                  fontSize: 16,
                  mb: 3,
                  p: 2,
                  bgcolor: COLORS.earthBrownSoft,
                  borderLeft: `4px solid ${COLORS.accentPrimary}`,
                  borderRadius: 1,
                }}
              >
                <strong>What it covers: </strong>
                {type.covers}
              </Box>
              <Checks items={type.points} />
            </div>
          </Box>
        </Container>
      </Box>

      {/* WORKFLOW */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: COLORS.brandGreen,
          color: COLORS.white,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", mb: 6 }}>
            <Label light center>
              How a survey works
            </Label>
            <Box component="h2" sx={{ ...h2, color: COLORS.white }}>
              From assignment to report
            </Box>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "300px 1fr" },
              bgcolor: COLORS.white,
              borderRadius: 3,
              overflow: "hidden",
              color: COLORS.textPrimary,
            }}
          >
            <Box
              role="tablist"
              aria-label="Survey steps"
              aria-orientation="vertical"
              sx={{
                display: "flex",
                flexDirection: { xs: "row", md: "column" },
                overflowX: { xs: "auto", md: "visible" },
                bgcolor: COLORS.surfaceMuted,
              }}
            >
              {STEPS.map((s, i) => (
                <Box
                  key={s.title}
                  component="button"
                  type="button"
                  role="tab"
                  aria-selected={i === step}
                  onClick={() => setStep(i)}
                  sx={{
                    all: "unset",
                    boxSizing: "border-box",
                    cursor: "pointer",
                    flex: { xs: "0 0 auto", md: 1 },
                    minWidth: { xs: 130, md: 0 },
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 2.5,
                    py: { xs: 2, md: 2.5 },
                    fontFamily: FONTS.heading,
                    fontSize: 18,
                    bgcolor: i === step ? COLORS.white : "transparent",
                    color:
                      i === step ? COLORS.brandGreen : COLORS.textSecondary,
                    borderLeft: {
                      md: `5px solid ${i === step ? COLORS.accentPrimary : "transparent"}`,
                    },
                    borderBottom: {
                      xs: `4px solid ${i === step ? COLORS.accentPrimary : "transparent"}`,
                      md: `1px solid ${COLORS.borderLight}`,
                    },
                    ...focus,
                  }}
                >
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      flexShrink: 0,
                      bgcolor:
                        i === step ? COLORS.accentPrimary : COLORS.borderStrong,
                      color: COLORS.textPrimary,
                      fontWeight: 700,
                      fontSize: 15,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {i + 1}
                  </Box>
                  {s.title}
                </Box>
              ))}
            </Box>
            <Box
              key={step}
              role="tabpanel"
              sx={{ p: { xs: 3, md: 6 }, animation: "svIn .35s ease" }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  bgcolor: COLORS.brandGreenSoft,
                  color: COLORS.brandGreen,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mb: 2,
                }}
              >
                <StepIcon size={30} aria-hidden="true" />
              </Box>
              <Box
                component="h3"
                sx={{
                  fontFamily: FONTS.heading,
                  color: COLORS.brandGreen,
                  fontSize: { xs: 24, md: 30 },
                  m: 0,
                  mb: 1.5,
                }}
              >
                Step {step + 1}: {current.title}
              </Box>
              <Box component="p" sx={{ ...body, mb: 3 }}>
                {current.lead}
              </Box>
              <Checks items={current.points} />
              <Box
                aria-hidden="true"
                sx={{
                  mt: 4,
                  height: 6,
                  borderRadius: 3,
                  bgcolor: COLORS.borderLight,
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    width: `${((step + 1) / STEPS.length) * 100}%`,
                    bgcolor: COLORS.accentPrimary,
                    borderRadius: 3,
                    transition: "width .35s",
                  }}
                />
              </Box>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}
              >
                <Button
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                  sx={{
                    fontFamily: FONTS.body,
                    textTransform: "none",
                    fontWeight: 600,
                    color: COLORS.brandGreen,
                  }}
                >
                  Previous
                </Button>
                <Button
                  disabled={step === STEPS.length - 1}
                  onClick={() => setStep(step + 1)}
                  sx={{
                    fontFamily: FONTS.body,
                    textTransform: "none",
                    fontWeight: 600,
                    px: 3,
                    bgcolor: COLORS.accentPrimary,
                    color: COLORS.textPrimary,
                    "&:hover": { bgcolor: COLORS.accentHover },
                    "&.Mui-disabled": { opacity: 0.4 },
                  }}
                >
                  Next step
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* FEATURES + PHOTO */}
      <Box
        component="section"
        sx={{ py: { xs: 8, md: 12 }, bgcolor: COLORS.surface }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" },
            gap: { xs: 5, md: 8 },
            alignItems: "center",
          }}
        >
          <div>
            <Label>Why our surveys are reliable</Label>
            <Box component="h2" sx={h2}>
              Controls built into every survey
            </Box>
            <Box component="p" sx={{ ...body, mb: 3 }}>
              Our own apps and our own review teams make each record traceable.
            </Box>
            <Box
              component="img"
              src={team}
              alt="Aapurti field team"
              sx={{
                width: "100%",
                height: { xs: 220, md: 280 },
                objectFit: "cover",
                borderRadius: 2,
              }}
            />
          </div>
          <Box
            component="ul"
            sx={{
              listStyle: "none",
              p: 0,
              m: 0,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2.5,
            }}
          >
            {FEATURES.map(([Icon, title, text]) => (
              <Box
                component="li"
                key={title}
                sx={{
                  p: 3,
                  bgcolor: COLORS.white,
                  border: `1px solid ${COLORS.borderLight}`,
                  borderBottom: `3px solid ${COLORS.accentPrimary}`,
                  borderRadius: 2,
                }}
              >
                <Icon size={28} color={COLORS.brandGreen} aria-hidden="true" />
                <Box
                  component="h3"
                  sx={{
                    fontFamily: FONTS.heading,
                    color: COLORS.brandGreen,
                    fontSize: 19,
                    m: 0,
                    my: 1,
                  }}
                >
                  {title}
                </Box>
                <Box component="p" sx={{ ...body, fontSize: 16 }}>
                  {text}
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <CtaBanner />
    </main>
  );
}
