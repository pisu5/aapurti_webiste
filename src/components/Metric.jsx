import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import {
  FileCheck,
  ClipboardList,
  Sprout,
  Activity,
  MapPin,
} from "lucide-react";
import { COLORS, FONTS } from "../styles/colors";
import field from "../assets/field_survey.jpg";

const METRICS = [
  {
    icon: FileCheck,
    value: 1.57,
    decimals: 2,
    suffix: " Cr+",
    label: "Applications audited",
  },
  {
    icon: ClipboardList,
    value: 547000,
    suffix: "+",
    label: "Loss surveys completed",
  },
  { icon: Sprout, value: 174000, suffix: "+", label: "CCEs co-witnessed" },
  { icon: Activity, value: 50000, suffix: "+", label: "Crop health surveys" }, // CONFIRM against company records
  { icon: MapPin, value: 11, suffix: "", label: "States covered" }, // CONFIRM: one slide says 9
];

// Counts up once when the section is first seen.
function Count({ value, decimals = 0, suffix, start }) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!start) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value);
      return undefined;
    }
    let frame;
    let first;
    const tick = (time) => {
      first ??= time;
      const p = Math.min((time - first) / 1600, 1);
      setShown(value * (1 - (1 - p) ** 3));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  const format = (n) =>
    n.toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) + suffix;
  return (
    <span role="img" aria-label={format(value)}>
      <span aria-hidden="true">{format(shown)}</span>
    </span>
  );
}

export default function MetricsSection() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      component="section"
      aria-labelledby="metrics-heading"
      sx={{
        position: "relative",
        py: { xs: 8, md: 11 },
        color: COLORS.white,
        textAlign: "center",
        backgroundImage: `url(${field})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: { md: "fixed" },
      }}
    >
      <Box
        sx={{ position: "absolute", inset: 0, bgcolor: "rgba(86,85,36,.93)" }}
      />
      <Container maxWidth="lg" sx={{ position: "relative" }}>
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
            color: COLORS.accentPrimary,
          }}
        >
          <Box
            component="span"
            sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
          />{" "}
          Our track record{" "}
          <Box
            component="span"
            sx={{ width: 36, height: 3, bgcolor: COLORS.accentPrimary }}
          />
        </Box>
        <Box
          component="h2"
          id="metrics-heading"
          sx={{
            fontFamily: FONTS.heading,
            fontSize: { xs: 28, md: 40 },
            lineHeight: 1.3,
            m: 0,
            mb: { xs: 5, md: 8 },
          }}
        >
          Our field work in numbers
        </Box>

        <Box
          component="ul"
          sx={{
            listStyle: "none",
            p: 0,
            m: 0,
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr 1fr",
              sm: "repeat(3, 1fr)",
              md: "repeat(5, 1fr)",
            },
            rowGap: 5,
          }}
        >
          {METRICS.map(({ icon: Icon, label, ...rest }, i) => (
            <Box
              component="li"
              key={label}
              sx={{
                px: 2,
                gridColumn: {
                  xs: i === METRICS.length - 1 ? "1 / -1" : "auto",
                  sm: "auto",
                },
                borderLeft: {
                  md: i ? "1px solid rgba(255,255,255,.25)" : "none",
                },
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                  borderRadius: "50%",
                  bgcolor: COLORS.accentPrimary,
                  color: COLORS.textPrimary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={30} aria-hidden="true" />
              </Box>
              <Box
                sx={{
                  fontFamily: FONTS.heading,
                  fontWeight: 700,
                  fontSize: { xs: 28, md: 34 },
                  lineHeight: 1.2,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                <Count {...rest} start={seen} />
              </Box>
              <Box
                sx={{
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  mt: 0.75,
                  opacity: 0.9,
                }}
              >
                {label}
              </Box>
            </Box>
          ))}
        </Box>

        {pathname !== "/business" && (
          <Button
            component={Link}
            to="/business"
            sx={{
              mt: { xs: 6, md: 8 },
              fontFamily: FONTS.body,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 17,
              px: 4,
              py: 1.3,
              borderRadius: 1,
              bgcolor: COLORS.accentPrimary,
              color: COLORS.textPrimary,
              "&:hover": { bgcolor: COLORS.accentHover },
            }}
          >
            See our track record
          </Button>
        )}
      </Container>
    </Box>
  );
}
