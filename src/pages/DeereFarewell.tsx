import { Box, Typography } from "@mui/material";
import {
  ContactBlock,
  FarewellLayout,
  PageFooter,
  Photo,
  Section,
  SectionDivider,
} from "../components/farewell/Farewell";
import { useFarewellStyles } from "../components/farewell/useFarewellStyles";

const workItems: string[] = [
  "Helped the team start using AI coding agents in daily work, and shared how I use them so others could pick it up",
  "Pushed for writing tests first and merging small changes often",
  "Added browser tests that check the app the way a user would before a release goes out",
  "Raised test coverage on a product our team owns from about half the code to most of it",
  "Built tooling that traces a production alert back to the change that caused it",
];

const lessons: string[] = [
  "Being part-time taught me to leave work in a state someone else could pick up. I was in and out around classes, so every change had to be small, tested, and explained well enough that the team didn't need me in the room.",
  "Working on software people depend on changed what done means to me. A pull request isn't done when it works on my machine. It's done when the next person can trust it. That's where my push for tests came from.",
  "Bringing AI agents onto a real team was different from using them on side projects. They only helped once we agreed on how to check their work, so tests and agents ended up being the same conversation.",
];

const DeereFarewell = () => {
  const { accent, proseSx } = useFarewellStyles();

  return (
    <FarewellLayout>
      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: "0.78rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: accent,
            mb: 1.5,
          }}
        >
          Software Engineering · Operations and Workforce · Two years
        </Typography>
        <Typography
          component="h1"
          variant="h4"
          sx={{
            fontSize: { xs: "2rem", md: "2.6rem" },
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            mb: 3,
          }}
        >
          Two Years at John Deere
        </Typography>
        <Typography component="p" variant="body1" sx={proseSx}>
          I spent two years at John Deere as a part-time student software
          engineer while finishing school. I started on the Operations team,
          moved to Workforce, and I'm leaving right as the two teams merge into
          one. That felt like the right ending: the two groups I learned from
          becoming one team.
        </Typography>

        <Photo
          src="/images/deere/team-lunch.jpg"
          alt="About a dozen John Deere teammates standing together in a restaurant."
          caption="The team, out to lunch."
        />
      </Box>

      <SectionDivider />

      <Section
        title="What I Worked On"
        subtitle="Mostly the parts of shipping software that make the next change safer."
      >
        <Box
          component="ul"
          sx={{ ...proseSx, m: 0, pl: 3, display: "flex", flexDirection: "column", gap: 1.5 }}
        >
          {workItems.map((item) => (
            <Typography key={item} component="li" variant="body1" sx={proseSx}>
              {item}
            </Typography>
          ))}
        </Box>
      </Section>

      <SectionDivider />

      <Section title="What Two Years Taught Me" subtitle="A few things I'll take with me.">
        {lessons.map((paragraph) => (
          <Typography key={paragraph} component="p" variant="body1" sx={{ ...proseSx, mb: 2.5 }}>
            {paragraph}
          </Typography>
        ))}
      </Section>

      <SectionDivider />

      <Section title="People I'm Grateful For" subtitle="The part I'll remember longest.">
        <Typography component="p" variant="body1" sx={proseSx}>
          Thank you to the Operations and Workforce teams for reviewing my
          code, answering my questions, and treating a part-time student like
          a full member of the team. Two years is long enough for coworkers to
          become people you look forward to seeing.
        </Typography>
      </Section>

      <SectionDivider />

      <Box component="section" sx={{ mb: { xs: 5, md: 6 } }}>
        <Typography
          component="p"
          variant="body1"
          sx={{ ...proseSx, fontSize: "1.1rem", fontWeight: 500 }}
        >
          If we worked together, thank you. Let's stay in touch.
        </Typography>
        <ContactBlock />
      </Box>

      <PageFooter>
        About this page: no internal systems, screenshots, or numbers. Just
        what the two years were like.
      </PageFooter>
    </FarewellLayout>
  );
};

export default DeereFarewell;
