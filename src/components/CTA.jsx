import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
  ButtonBase,
  TextField,
  Paper,
  Divider,
  InputAdornment,
  CircularProgress,
} from "@mui/material";
import {
  PhoneInTalkOutlined,
  EmailOutlined,
  SendRounded,
  ArrowForwardRounded,
  ArrowBackRounded,
  CheckRounded,
  CheckCircleRounded,
  ErrorOutlineRounded,
} from "@mui/icons-material";
import { COLORS, THEME, FONTS } from "../styles/colors";

/* ------------------------------------------------------------------ */
/* Config & content                                                    */
/* ------------------------------------------------------------------ */

// Your backend route (see api/contact.js). The Resend key lives only there.
const ENDPOINT = "/api/website/contact";
const CONTACT = {
  email: "services@aapurti.in",
  // Add your number (e.g. "+91 98765 43210"). The row stays hidden while empty.
  phone: "",
};

const SERVICE_OPTIONS = [
  { value: "cce", label: "CCE Co-Witnessing" },
  { value: "localized", label: "Crop Loss Surveys – Localized Calamity" },
  { value: "post-harvest", label: "Crop Loss Surveys – Post-Harvest" },
  { value: "enrolment-qc", label: "QC of PMFBY Enrollment Applications" },
  { value: "form-qc", label: "QC of Survey Forms" },
  { value: "health", label: "Crop Health Monitoring" },
  { value: "other", label: "Other Agricultural Survey & Rural Operations" },
];

const NEXT_STEPS = [
  {
    title: "Share your requirements",
    description: "Tell us about your project, service and coverage needs.",
  },
  {
    title: "Discuss the scope",
    description: "Our team connects with you to clarify the details.",
  },
  {
    title: "Agree the next steps",
    description: "We align on the approach and the way forward.",
  },
];

const FORM_STEPS = ["Your details", "Your requirement"];
const MAX_DETAILS = 1500;
const ERROR_COLOR = "#B42318";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  services: [],
  projectDetails: "",
  website: "", // honeypot – must stay empty
};

/* ------------------------------------------------------------------ */
/* Validation                                                          */
/* ------------------------------------------------------------------ */

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email, such as name@company.com.";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Enter your phone number.";
  } else if (
    !/^[+\d\s()-]+$/.test(values.phone.trim()) ||
    digits.length < 10 ||
    digits.length > 13
  ) {
    errors.phone = "Enter a valid phone number with 10 or more digits.";
  }

  return errors;
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const focusRing = {
  outline: `3px solid ${COLORS.brandGreen}`,
  outlineOffset: 2,
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: COLORS.white,
    color: THEME.heading,
    fontFamily: FONTS.body,
    fontSize: "0.95rem",
    transition: "border-color 150ms ease, box-shadow 150ms ease",
    "& fieldset": { borderColor: COLORS.borderStrong, borderWidth: "1px" },
    "&:hover fieldset": { borderColor: THEME.mutedText },
    "&.Mui-focused": { boxShadow: `0 0 0 3px ${COLORS.brandGreenSoft}` },
    "&.Mui-focused fieldset": {
      borderColor: COLORS.brandGreen,
      borderWidth: "1px",
    },
    "&.Mui-error fieldset": { borderColor: ERROR_COLOR },
    "&.Mui-error.Mui-focused": {
      boxShadow: "0 0 0 3px rgba(180, 35, 24, 0.12)",
    },
  },
  "& .MuiOutlinedInput-input": { padding: "12px 14px" },
  "& .MuiOutlinedInput-inputMultiline": { padding: 0 },
  "& .MuiOutlinedInput-root.MuiInputBase-multiline": { padding: "12px 14px" },
  "& .MuiOutlinedInput-input::placeholder": {
    color: COLORS.textMuted,
    opacity: 0.75,
  },
  "& .MuiFormHelperText-root": {
    mx: 0,
    mt: 0.75,
    fontFamily: FONTS.body,
    fontSize: "0.8rem",
    lineHeight: 1.4,
    "&.Mui-error": { color: ERROR_COLOR },
  },
};

const stepInSx = {
  animation: "stepIn 240ms ease-out",
  "@keyframes stepIn": {
    from: { opacity: 0, transform: "translateY(8px)" },
    to: { opacity: 1, transform: "translateY(0)" },
  },
  "@media (prefers-reduced-motion: reduce)": { animation: "none" },
  "&:focus": { outline: "none" },
};

/* ------------------------------------------------------------------ */
/* Small components                                                    */
/* ------------------------------------------------------------------ */

function Field({
  id,
  label,
  required = false,
  optional = false,
  fullWidth = false,
  error,
  valid = false,
  ...rest
}) {
  return (
    <Box sx={{ gridColumn: fullWidth ? "1 / -1" : "auto", minWidth: 0 }}>
      <Typography
        component="label"
        htmlFor={id}
        sx={{
          display: "block",
          mb: 0.75,
          color: THEME.heading,
          fontFamily: FONTS.body,
          fontSize: "0.86rem",
          fontWeight: 600,
          lineHeight: 1.4,
        }}
      >
        {label}
        {required && (
          <Box
            component="span"
            aria-hidden="true"
            sx={{ ml: 0.4, color: ERROR_COLOR }}
          >
            *
          </Box>
        )}
        {optional && (
          <Box
            component="span"
            sx={{ ml: 0.75, color: THEME.mutedText, fontWeight: 400 }}
          >
            Optional
          </Box>
        )}
      </Typography>
      <TextField
        id={id}
        fullWidth
        variant="outlined"
        required={required}
        error={Boolean(error)}
        helperText={error || undefined}
        sx={inputSx}
        InputProps={{
          endAdornment: valid ? (
            <InputAdornment position="end">
              <CheckCircleRounded
                sx={{ fontSize: 20, color: COLORS.brandGreen }}
              />
            </InputAdornment>
          ) : undefined,
        }}
        {...rest}
      />
    </Box>
  );
}

function ServiceTile({ label, selected, onToggle }) {
  return (
    <ButtonBase
      role="checkbox"
      aria-checked={selected}
      onClick={onToggle}
      sx={{
        width: "100%",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: 1.25,
        px: 1.75,
        py: 1.5,
        textAlign: "left",
        borderRadius: "8px",
        border: `1px solid ${selected ? COLORS.brandGreen : COLORS.borderStrong}`,
        backgroundColor: selected ? COLORS.brandGreenSoft : COLORS.white,
        color: THEME.heading,
        fontFamily: FONTS.body,
        fontSize: "0.9rem",
        lineHeight: 1.4,
        transition: "border-color 150ms ease, background-color 150ms ease",
        "&:hover": {
          borderColor: selected ? COLORS.brandGreen : THEME.mutedText,
        },
        "&.Mui-focusVisible": focusRing,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          mt: "1px",
          width: 18,
          height: 18,
          flex: "0 0 auto",
          display: "grid",
          placeItems: "center",
          borderRadius: "5px",
          color: COLORS.white,
          border: `1px solid ${selected ? COLORS.brandGreen : COLORS.borderStrong}`,
          backgroundColor: selected ? COLORS.brandGreen : COLORS.white,
          transition: "background-color 150ms ease, border-color 150ms ease",
        }}
      >
        {selected && <CheckRounded sx={{ fontSize: 14 }} />}
      </Box>
      {label}
    </ButtonBase>
  );
}

function ProgressHeader({ step, onSelect }) {
  return (
    <Box
      component="nav"
      aria-label="Form progress"
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 1.5,
        mb: 4,
      }}
    >
      {FORM_STEPS.map((label, index) => {
        const done = index < step;
        const active = index === step;
        return (
          <ButtonBase
            key={label}
            onClick={() => onSelect(index)}
            aria-current={active ? "step" : undefined}
            sx={{
              display: "block",
              textAlign: "left",
              borderRadius: "6px",
              "&.Mui-focusVisible": focusRing,
            }}
          >
            <Box
              sx={{
                height: 4,
                borderRadius: 2,
                backgroundColor:
                  done || active ? COLORS.brandGreen : THEME.border,
                transition: "background-color 220ms ease",
              }}
            />
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ mt: 1.1 }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 22,
                  height: 22,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  fontFamily: FONTS.body,
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: done || active ? COLORS.white : THEME.mutedText,
                  backgroundColor:
                    done || active ? COLORS.brandGreen : COLORS.surfaceMuted,
                  transition: "background-color 220ms ease",
                }}
              >
                {done ? <CheckRounded sx={{ fontSize: 14 }} /> : index + 1}
              </Box>
              <Typography
                sx={{
                  color: active || done ? THEME.heading : THEME.mutedText,
                  fontFamily: FONTS.body,
                  fontSize: "0.86rem",
                  fontWeight: active ? 700 : 500,
                }}
              >
                {label}
              </Typography>
            </Stack>
          </ButtonBase>
        );
      })}
    </Box>
  );
}

function ContactRow({ icon, label, value, href }) {
  return (
    <Stack direction="row" spacing={1.75} alignItems="flex-start">
      <Box sx={{ mt: 0.25, color: COLORS.accentPrimary, display: "flex" }}>
        {React.cloneElement(icon, { sx: { fontSize: 20 } })}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            color: "rgba(255,255,255,0.7)",
            fontFamily: FONTS.body,
            fontSize: "0.82rem",
            lineHeight: 1.4,
          }}
        >
          {label}
        </Typography>
        <Typography
          component="a"
          href={href}
          sx={{
            display: "inline-block",
            mt: 0.25,
            color: COLORS.white,
            fontFamily: FONTS.body,
            fontSize: "0.96rem",
            fontWeight: 600,
            textDecoration: "none",
            overflowWrap: "anywhere",
            "&:hover": { textDecoration: "underline", textUnderlineOffset: 3 },
            "&:focus-visible": {
              outline: `2px solid ${COLORS.accentPrimary}`,
              outlineOffset: 3,
              borderRadius: "2px",
            },
          }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

function SuccessView({ name, email, services, onReset, headingRef }) {
  const firstName = name.trim().split(/\s+/)[0];
  return (
    <Box sx={{ ...stepInSx, py: { xs: 2, md: 5 }, textAlign: "center" }}>
      <Box
        aria-hidden="true"
        sx={{
          mx: "auto",
          mb: 3,
          width: 64,
          height: 64,
          display: "grid",
          placeItems: "center",
          borderRadius: "50%",
          color: COLORS.white,
          backgroundColor: COLORS.brandGreen,
          animation: "pop 380ms cubic-bezier(.2,1.4,.4,1)",
          "@keyframes pop": {
            from: { transform: "scale(0.6)", opacity: 0 },
            to: { transform: "scale(1)", opacity: 1 },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      >
        <CheckRounded sx={{ fontSize: 34 }} />
      </Box>

      <Typography
        ref={headingRef}
        tabIndex={-1}
        component="h3"
        sx={{
          color: THEME.heading,
          fontFamily: FONTS.heading,
          fontSize: { xs: "1.5rem", md: "1.75rem" },
          fontWeight: 700,
          letterSpacing: "-0.02em",
          "&:focus": { outline: "none" },
        }}
      >
        Request sent{firstName ? `, thank you ${firstName}` : ""}
      </Typography>
      <Typography
        sx={{
          mx: "auto",
          mt: 1.25,
          maxWidth: "44ch",
          color: THEME.mutedText,
          fontFamily: FONTS.body,
          fontSize: "0.95rem",
          lineHeight: 1.65,
        }}
      >
        We have received your details. Our team will contact you at{" "}
        <Box component="strong" sx={{ color: THEME.heading, fontWeight: 600 }}>
          {email}
        </Box>
        .
      </Typography>

      {services.length > 0 && (
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          useFlexGap
          spacing={1}
          sx={{ mt: 3 }}
        >
          {services.map((label) => (
            <Box
              key={label}
              sx={{
                px: 1.5,
                py: 0.6,
                borderRadius: "999px",
                backgroundColor: COLORS.brandGreenSoft,
                color: THEME.heading,
                fontFamily: FONTS.body,
                fontSize: "0.8rem",
              }}
            >
              {label}
            </Box>
          ))}
        </Stack>
      )}

      <Button
        onClick={onReset}
        sx={{
          mt: 4,
          textTransform: "none",
          fontFamily: FONTS.body,
          fontWeight: 600,
          color: THEME.primary,
        }}
      >
        Send another request
      </Button>
    </Box>
  );
}

/* ------------------------------------------------------------------ */
/* Main component                                                      */
/* ------------------------------------------------------------------ */

export default function AgroContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const stepRef = useRef(null);
  const successRef = useRef(null);
  const mounted = useRef(false);

  const errors = validate(form);
  const showError = (name) =>
    touched[name] || attempted ? errors[name] : undefined;
  const isValid = (name) => touched[name] && !errors[name] && form[name].trim();

  // Move focus to the new step / success message after a user action.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (status === "success") successRef.current?.focus();
    else stepRef.current?.focus();
  }, [step, status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (status === "error") setStatus("idle");
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const toggleService = (label) => {
    setForm((current) => ({
      ...current,
      services: current.services.includes(label)
        ? current.services.filter((item) => item !== label)
        : [...current.services, label],
    }));
  };

  const goNext = () => {
    setAttempted(true);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return false;
    }
    setStep(1);
    return true;
  };

  const handleSelectStep = (index) => {
    if (index < step) setStep(index);
    else if (index > step) goNext();
  };

  const send = async () => {
    setStatus("sending");
    setErrorMessage("");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          organization: form.organization.trim(),
          services: form.services,
          projectDetails: form.projectDetails.trim(),
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error || "We couldn't send your request. Please try again.",
        );
      }
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error.name === "AbortError"
          ? "The request timed out. Check your connection and try again."
          : error.message || "We couldn't send your request. Please try again.",
      );
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (status === "sending") return;
    if (step === 0) goNext();
    else send();
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setTouched({});
    setAttempted(false);
    setStep(0);
    setStatus("idle");
    setErrorMessage("");
  };

  const sending = status === "sending";

  return (
    <Box
      component="section"
      id="contact"
      aria-labelledby="contact-heading"
      sx={{
        py: { xs: 7, sm: 9, md: 11 },
        px: { xs: 2, sm: 3 },
        backgroundColor: THEME.background,
      }}
    >
      <Container maxWidth="lg" disableGutters>
        {/* Section header */}
        <Box sx={{ maxWidth: 680, mb: { xs: 4, md: 5 } }}>
          <Typography
            id="contact-heading"
            component="h2"
            sx={{
              color: THEME.heading,
              fontFamily: FONTS.heading,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "2.9rem" },
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
              textWrap: "balance",
            }}
          >
            Let’s discuss your next project
          </Typography>
          <Typography
            sx={{
              mt: 2,
              maxWidth: "60ch",
              color: THEME.body,
              fontFamily: FONTS.body,
              fontSize: { xs: "0.98rem", md: "1.05rem" },
              lineHeight: 1.7,
            }}
          >
            Tell us what your organization needs. Our team will help you find
            the right agricultural survey, verification or field-operation
            service.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(290px, 0.75fr) minmax(0, 1.25fr)",
            },
            overflow: "hidden",
            border: `1px solid ${THEME.border}`,
            borderRadius: "12px",
            backgroundColor: THEME.card,
            boxShadow:
              "0 1px 2px rgba(16, 24, 16, 0.04), 0 12px 32px rgba(16, 24, 16, 0.06)",
          }}
        >
          {/* Information panel */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              p: { xs: 3, sm: 4, md: 5 },
              color: COLORS.white,
              backgroundColor: COLORS.brandGreen,
            }}
          >
            <Box>
              <Typography
                component="h3"
                sx={{
                  color: COLORS.white,
                  fontFamily: FONTS.heading,
                  fontSize: { xs: "1.45rem", md: "1.65rem" },
                  fontWeight: 700,
                  lineHeight: 1.25,
                  letterSpacing: "-0.02em",
                }}
              >
                Agricultural operations, handled with precision
              </Typography>
              <Typography
                sx={{
                  mt: 1.5,
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: FONTS.body,
                  fontSize: "0.94rem",
                  lineHeight: 1.7,
                }}
              >
                Connect with Aapurti to discuss your project scope, operational
                requirements and service needs.
              </Typography>
            </Box>

            <Box>
              <Typography
                component="h4"
                sx={{
                  mb: 2.5,
                  color: COLORS.white,
                  fontFamily: FONTS.body,
                  fontSize: "0.95rem",
                  fontWeight: 700,
                }}
              >
                What happens next
              </Typography>
              <Stack
                component="ol"
                spacing={2.5}
                sx={{ m: 0, p: 0, listStyle: "none" }}
              >
                {NEXT_STEPS.map((item, index) => (
                  <Stack
                    key={item.title}
                    component="li"
                    direction="row"
                    spacing={1.75}
                    alignItems="flex-start"
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 28,
                        height: 28,
                        flex: "0 0 auto",
                        display: "grid",
                        placeItems: "center",
                        borderRadius: "50%",
                        border: "1px solid rgba(255,255,255,0.45)",
                        color: COLORS.white,
                        fontFamily: FONTS.body,
                        fontSize: "0.8rem",
                        fontWeight: 700,
                      }}
                    >
                      {index + 1}
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          color: COLORS.white,
                          fontFamily: FONTS.body,
                          fontSize: "0.92rem",
                          fontWeight: 600,
                          lineHeight: 1.4,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        sx={{
                          mt: 0.25,
                          color: "rgba(255,255,255,0.72)",
                          fontFamily: FONTS.body,
                          fontSize: "0.85rem",
                          lineHeight: 1.55,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Box>

            <Box sx={{ mt: { md: "auto" } }}>
              <Divider sx={{ mb: 3, borderColor: "rgba(255,255,255,0.2)" }} />
              <Stack spacing={2.25}>
                {CONTACT.phone && (
                  <ContactRow
                    icon={<PhoneInTalkOutlined />}
                    label="Phone"
                    value={CONTACT.phone}
                    href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}
                  />
                )}
                <ContactRow
                  icon={<EmailOutlined />}
                  label="Email"
                  value={CONTACT.email}
                  href={`mailto:${CONTACT.email}`}
                />
              </Stack>
            </Box>
          </Box>

          {/* Form area */}
          <Box
            sx={{
              minWidth: 0,
              p: { xs: 3, sm: 4, md: 5 },
              backgroundColor: THEME.card,
            }}
          >
            {status === "success" ? (
              <SuccessView
                name={form.fullName}
                email={form.email.trim()}
                services={form.services}
                onReset={handleReset}
                headingRef={successRef}
              />
            ) : (
              <>
                <Box sx={{ mb: 3.5 }}>
                  <Typography
                    component="h3"
                    sx={{
                      color: THEME.heading,
                      fontFamily: FONTS.heading,
                      fontSize: { xs: "1.45rem", md: "1.65rem" },
                      fontWeight: 700,
                      lineHeight: 1.25,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Request a consultation
                  </Typography>
                  <Typography
                    sx={{
                      mt: 0.75,
                      color: THEME.mutedText,
                      fontFamily: FONTS.body,
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                    }}
                  >
                    It takes about a minute. Fields marked * are required.
                  </Typography>
                </Box>

                <ProgressHeader step={step} onSelect={handleSelectStep} />

                <Box component="form" onSubmit={handleSubmit} noValidate>
                  {/* Honeypot – hidden from people, filled by bots */}
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: "absolute",
                      left: "-9999px",
                      height: 0,
                      overflow: "hidden",
                    }}
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </Box>

                  <Box
                    key={step}
                    ref={stepRef}
                    tabIndex={-1}
                    sx={{
                      ...stepInSx,
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, minmax(0, 1fr))",
                      },
                      columnGap: 2.5,
                      rowGap: 2.75,
                    }}
                  >
                    {step === 0 && (
                      <>
                        <Field
                          id="contact-fullName"
                          name="fullName"
                          label="Full name"
                          placeholder="Your full name"
                          autoComplete="name"
                          value={form.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={showError("fullName")}
                          valid={isValid("fullName")}
                          required
                        />
                        <Field
                          id="contact-email"
                          name="email"
                          type="email"
                          label="Work email"
                          placeholder="name@company.com"
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={showError("email")}
                          valid={isValid("email")}
                          required
                        />
                        <Field
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          label="Phone number"
                          placeholder="+91 00000 00000"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          error={showError("phone")}
                          valid={isValid("phone")}
                          required
                        />
                        <Field
                          id="contact-organization"
                          name="organization"
                          label="Organization"
                          placeholder="Company or department"
                          autoComplete="organization"
                          value={form.organization}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          optional
                        />
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <Box sx={{ gridColumn: "1 / -1" }}>
                          <Typography
                            id="services-label"
                            sx={{
                              mb: 1.25,
                              color: THEME.heading,
                              fontFamily: FONTS.body,
                              fontSize: "0.86rem",
                              fontWeight: 600,
                            }}
                          >
                            Which services are you interested in?
                            <Box
                              component="span"
                              sx={{
                                ml: 0.75,
                                color: THEME.mutedText,
                                fontWeight: 400,
                              }}
                            >
                              Select all that apply
                            </Box>
                          </Typography>
                          <Box
                            role="group"
                            aria-labelledby="services-label"
                            sx={{
                              display: "grid",
                              gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                              },
                              gap: 1.25,
                            }}
                          >
                            {SERVICE_OPTIONS.map((option) => (
                              <ServiceTile
                                key={option.value}
                                label={option.label}
                                selected={form.services.includes(option.label)}
                                onToggle={() => toggleService(option.label)}
                              />
                            ))}
                          </Box>
                        </Box>

                        <Box sx={{ gridColumn: "1 / -1" }}>
                          <Field
                            id="contact-projectDetails"
                            name="projectDetails"
                            label="Project details"
                            placeholder="Location, scale, timeline or anything else that helps us prepare."
                            value={form.projectDetails}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            inputProps={{ maxLength: MAX_DETAILS }}
                            multiline
                            minRows={4}
                            maxRows={8}
                            fullWidth
                            optional
                          />
                          <Typography
                            sx={{
                              mt: 0.75,
                              textAlign: "right",
                              color: THEME.mutedText,
                              fontFamily: FONTS.body,
                              fontSize: "0.78rem",
                            }}
                          >
                            {form.projectDetails.length} / {MAX_DETAILS}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Box>

                  {status === "error" && (
                    <Stack
                      role="alert"
                      direction="row"
                      spacing={1.25}
                      alignItems="flex-start"
                      sx={{
                        mt: 3,
                        p: 1.75,
                        borderRadius: "8px",
                        border: "1px solid rgba(180, 35, 24, 0.25)",
                        backgroundColor: "rgba(180, 35, 24, 0.06)",
                      }}
                    >
                      <ErrorOutlineRounded
                        sx={{ mt: "1px", fontSize: 20, color: ERROR_COLOR }}
                      />
                      <Typography
                        sx={{
                          color: THEME.heading,
                          fontFamily: FONTS.body,
                          fontSize: "0.86rem",
                          lineHeight: 1.55,
                        }}
                      >
                        {errorMessage} You can also email us directly at{" "}
                        <Box
                          component="a"
                          href={`mailto:${CONTACT.email}`}
                          sx={{ color: "inherit", fontWeight: 600 }}
                        >
                          {CONTACT.email}
                        </Box>
                        .
                      </Typography>
                    </Stack>
                  )}

                  <Stack
                    direction="row"
                    spacing={1.5}
                    justifyContent={step === 0 ? "flex-end" : "space-between"}
                    sx={{ mt: 4 }}
                  >
                    {step === 1 && (
                      <Button
                        onClick={() => setStep(0)}
                        disabled={sending}
                        startIcon={<ArrowBackRounded />}
                        sx={{
                          minHeight: 50,
                          px: 2.5,
                          borderRadius: "8px",
                          color: THEME.heading,
                          fontFamily: FONTS.body,
                          fontWeight: 600,
                          textTransform: "none",
                          "&:hover": { backgroundColor: COLORS.surfaceMuted },
                          "&:focus-visible": focusRing,
                        }}
                      >
                        Back
                      </Button>
                    )}

                    <Button
                      type="submit"
                      variant="contained"
                      disabled={sending}
                      endIcon={
                        sending ? undefined : step === 0 ? (
                          <ArrowForwardRounded />
                        ) : (
                          <SendRounded />
                        )
                      }
                      startIcon={
                        sending ? (
                          <CircularProgress
                            size={18}
                            thickness={5}
                            sx={{ color: "inherit" }}
                          />
                        ) : undefined
                      }
                      sx={{
                        minHeight: 50,
                        minWidth: { xs: step === 0 ? "100%" : 0, sm: 190 },
                        flex: { xs: 1, sm: "0 0 auto" },
                        px: 3,
                        borderRadius: "8px",
                        color: THEME.ctaText,
                        backgroundColor: THEME.cta,
                        boxShadow: "none",
                        fontFamily: FONTS.body,
                        fontSize: "0.96rem",
                        fontWeight: 700,
                        textTransform: "none",
                        "&:hover": {
                          backgroundColor: THEME.ctaHover,
                          boxShadow: "none",
                        },
                        "&.Mui-disabled": {
                          color: THEME.ctaText,
                          backgroundColor: THEME.cta,
                          opacity: 0.7,
                        },
                        "&:focus-visible": focusRing,
                      }}
                    >
                      {sending
                        ? "Sending…"
                        : step === 0
                          ? "Continue"
                          : "Send request"}
                    </Button>
                  </Stack>
                </Box>
              </>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
