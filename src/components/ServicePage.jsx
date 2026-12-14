import React from "react";
import { Box, Container, Button } from "@mui/material";
import { COLORS, FONTS } from "../styles/colors";
import { CONTACT } from "../data/siteContent";
import { Section, List, text } from "./UI";

export const goldButton = {
  fontFamily: FONTS.body,
  textTransform: "none",
  fontWeight: 600,
  fontSize: 17,
  px: 4,
  py: 1.2,
  borderRadius: 2,
  bgcolor: COLORS.accentPrimary,
  color: COLORS.textPrimary,
  "&:hover": { bgcolor: COLORS.accentHover },
};

export function PageHeader({ title, intro, children }) {
  return (
    <Box
      sx={{
        bgcolor: COLORS.surface,
        pt: { xs: 13, md: 17 },
        pb: { xs: 6, md: 9 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          component="h1"
          sx={{
            fontFamily: FONTS.heading,
            color: COLORS.brandGreen,
            fontSize: { xs: 32, md: 46 },
            lineHeight: 1.35,
            m: 0,
            mb: 2,
            maxWidth: 780,
          }}
        >
          {title}
        </Box>
        <Box component="p" sx={{ ...text, fontSize: 19, maxWidth: 680 }}>
          {intro}
        </Box>
        {children}
      </Container>
    </Box>
  );
}

export default function ServicePage({
  title,
  intro,
  image,
  listTitle,
  items,
  stepsTitle,
  steps,
}) {
  return (
    <main>
      <PageHeader title={title} intro={intro}>
        <Button href={`mailto:${CONTACT.email}`} sx={{ ...goldButton, mt: 4 }}>
          Talk to our team
        </Button>
      </PageHeader>
      <Section title={listTitle}>
        {image && (
          <Box
            component="img"
            src={image}
            alt=""
            sx={{
              width: "100%",
              height: { xs: 220, md: 380 },
              objectFit: "cover",
              borderRadius: 3,
              mb: 5,
            }}
          />
        )}
        <List columns={3} items={items} />
      </Section>
      {steps && (
        <Section tint title={stepsTitle}>
          <List
            columns={3}
            items={steps.map((s, i) => ({
              ...s,
              title: `${i + 1}. ${s.title}`,
            }))}
          />
        </Section>
      )}
    </main>
  );
}
