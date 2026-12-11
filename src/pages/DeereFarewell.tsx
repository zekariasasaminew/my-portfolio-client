import { Box, Typography } from "@mui/material";
import {
  ContactBlock,
  FarewellLayout,
  Photo,
  Section,
  SectionDivider,
} from "../components/farewell/Farewell";
import { useFarewellStyles } from "../components/farewell/useFarewellStyles";

const workItems: { label: string; text: string }[] = [
  {
    label: "AI-assisted development",
    text: "Introduced AI coding agents into some of our development workflows and shared what I was learning with the team. I spent a lot of time experimenting with agent workflows, especially around making them more reliable and useful for everyday engineering tasks.",
  },
  {
    label: "Testing",
    text: "Advocated for test-driven development and smaller, more frequent changes. I also worked on improving our automated testing practices.",
  },
  {
    label: "End-to-end testing",
    text: "Added browser-based tests to catch issues before they reached production.",
  },
  {
    label: "Code coverage",
    text: "Helped increase test coverage on one of our applications from roughly 50% to significantly higher coverage.",
  },
  {
    label: "Observability and automation",
    text: "Built tooling to connect production alerts with the code changes that might have caused them, making it easier to investigate issues.",
  },
];

const lookingBack: string[] = [
  "One of the biggest things I learned is that writing code is only a small part of being a software engineer. When I first started, I was mostly focused on getting things working. Over time, I started paying more attention to whether the code was maintainable, whether we had enough tests, and whether someone else could easily understand what I'd changed.",
  "I also became really interested in how AI could change the way we build software. I spent a lot of time experimenting with coding agents, building workflows around them, and figuring out where they actually help versus where they create more work.",
  "And being a part-time engineer while going to school taught me a lot about communication. I wasn't always around, so I had to get better at documenting my work, keeping changes manageable, and making sure someone else could pick things up when I wasn't there.",
  "I'm still figuring a lot of this out, but I definitely approach engineering differently than I did two years ago.",
];

const people: string[] = [
  "This is probably the part I'll miss the most. I got to work with some really great people across both Operations and Workforce. People who took the time to explain things, review my code, answer my questions, and include me in conversations even when I was still figuring out what everyone was talking about.",
  "I'm especially grateful to the engineers who helped me get started and made time for me along the way. I came in as a student trying to get some experience, and I'm leaving with a much better understanding of the kind of engineer I want to become.",
];

const DeereFarewell = () => {
  const { accent, proseSx } = useFarewellStyles();
  const paragraphSx = { ...proseSx, mb: 2.5 };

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
          Software Engineering · Operations & Workforce · 2024–2026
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
        <Typography component="p" variant="body1" sx={paragraphSx}>
          I joined John Deere as a part-time student software engineer while
          studying computer science at Augustana College. What started as an
          opportunity to gain some real-world experience turned into almost
          two years of working with engineers I learned a ton from.
        </Typography>
        <Typography component="p" variant="body1" sx={paragraphSx}>
          I started on the Operations team and later moved to Workforce. Along
          the way, I got to work on production applications, contribute to
          engineering decisions, experiment with new tools, and see what it
          actually takes to maintain software beyond just writing code.
        </Typography>
        <Typography component="p" variant="body1" sx={proseSx}>
          I'm wrapping up my time here as the two teams come together, which
          is pretty cool considering I've had the chance to work with both.
        </Typography>

        <Photo
          src="/images/deere/team-lunch.jpg"
          alt="About a dozen John Deere teammates standing together in a restaurant."
          caption="The team, out to lunch."
        />
      </Box>

      <SectionDivider />

      <Section title="What I Worked On">
        <Typography component="p" variant="body1" sx={paragraphSx}>
          A few things I got to work on during my time here:
        </Typography>
        <Box
          component="ul"
          sx={{ ...proseSx, m: 0, mb: 2.5, pl: 3, display: "flex", flexDirection: "column", gap: 1.5 }}
        >
          {workItems.map(({ label, text }) => (
            <Typography key={label} component="li" variant="body1" sx={proseSx}>
              <Box component="strong" sx={{ fontWeight: 600 }}>
                {label}:
              </Box>{" "}
              {text}
            </Typography>
          ))}
        </Box>
        <Typography component="p" variant="body1" sx={proseSx}>
          There was plenty of other day-to-day engineering work too: fixing
          bugs, reviewing PRs, debugging things that worked locally but somehow
          broke elsewhere, and figuring out code I hadn't written. Honestly, a
          lot of my learning happened in those moments.
        </Typography>
      </Section>

      <SectionDivider />

      <Section title="Looking Back">
        {lookingBack.map((paragraph) => (
          <Typography key={paragraph} component="p" variant="body1" sx={paragraphSx}>
            {paragraph}
          </Typography>
        ))}
      </Section>

      <SectionDivider />

      <Section title="The People">
        {people.map((paragraph) => (
          <Typography key={paragraph} component="p" variant="body1" sx={paragraphSx}>
            {paragraph}
          </Typography>
        ))}
      </Section>

      <SectionDivider />

      <Box component="section" sx={{ mb: { xs: 5, md: 6 } }}>
        <Typography
          component="p"
          variant="body1"
          sx={{ ...proseSx, fontSize: "1.1rem", fontWeight: 500 }}
        >
          To everyone I worked with at Deere, thank you. I learned a lot from
          you, and I hope we stay in touch.
        </Typography>
        <ContactBlock />
      </Box>
    </FarewellLayout>
  );
};

export default DeereFarewell;
