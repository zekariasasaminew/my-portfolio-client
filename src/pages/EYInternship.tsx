import { Box, Typography, Divider, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const projects: { title: string; paragraphs: string[] }[] = [
  {
    title: "Certificate Processing Automation",
    paragraphs: [
      "One of my first projects involved a large certificate-processing cutover. Our team was working through more than 70,000 certificates over four days, and I wrote a JavaScript automation to help process a portion of them.",
      "It was a good introduction to working on something where deadlines, accuracy, and volume all mattered. Even relatively simple automation could save a significant amount of manual work.",
    ],
  },
  {
    title: "AI Agent Development",
    paragraphs: [
      "I designed and built a product-taxonomy classification agent using EY's internal AI agent development platform. The goal was to automate part of the product classification process. I experimented with the platform, worked through its limitations, and eventually documented an architecture for a custom-built agent that could support more advanced functionality.",
      "This was probably one of my favorite projects because it aligned closely with my interests in AI engineering and agent-based systems.",
    ],
  },
  {
    title: "Indirect Tax Analysis",
    paragraphs: [
      "I also worked on reconciling client spreadsheets with internal tax analyses. A lot of the work involved understanding how different datasets were structured, identifying inconsistencies, and figuring out where AI tools could help speed up repetitive comparisons.",
      "It gave me a better appreciation for how much context matters when working with financial and tax data.",
    ],
  },
  {
    title: "SAP S/4HANA E-Invoicing",
    paragraphs: [
      "I contributed to system design documentation for a multi-country e-invoicing implementation involving SAP S/4HANA. My work included documenting process flows and country-specific requirements.",
      "This was an opportunity to see how large enterprise systems are designed around different business processes and regulatory requirements.",
    ],
  },
  {
    title: "Vertex Taxability Matrix",
    paragraphs: [
      "Another project involved consolidating a 50-state taxability matrix from Vertex and translating the information into structured, plain-English taxability rules.",
      "What initially looked like a spreadsheet exercise turned out to involve quite a bit of interpretation and attention to detail. It was interesting seeing how much complexity exists behind determining whether a product or service is taxable in a particular state.",
    ],
  },
];

const lookingBack: string[] = [
  "Before this internship, most of my experience had been in traditional software development. I was used to working with codebases, debugging applications, and building features. At EY, I got to approach problems from a different perspective. Sometimes the best solution was a JavaScript script. Other times it was an AI agent, an Excel formula, or simply reorganizing information so someone could work with it more easily.",
  "I also learned that understanding the business problem is just as important as knowing how to implement a solution. Tax was completely new to me, and there were plenty of times when I had to ask questions before I could even begin working on something. I got more comfortable doing that throughout the summer.",
  "The consulting side was another adjustment. I had to think more carefully about how I documented my work, explained technical decisions, and communicated progress to people with different backgrounds.",
  "I particularly enjoyed getting to work on AI-related projects. Building an agent was one thing, but figuring out whether it could reliably handle a real business workflow was a much more interesting challenge.",
  "Overall, the internship gave me a better understanding of how software engineering, AI, and business processes come together in practice.",
];

const EYInternship = () => {
  const theme = useTheme();
  const accent = theme.palette.mode === "dark" ? "#E8B93B" : "#9B7F1F";

  const proseSx = {
    maxWidth: "70ch",
    lineHeight: 1.8,
    color: theme.palette.text.primary,
    opacity: 0.92,
  };

  const sectionDivider = (
    <Divider
      sx={{
        my: { xs: 5, md: 7 },
        borderColor: accent,
        opacity: 0.25,
        maxWidth: "120px",
      }}
    />
  );

  const photo = ({
    src,
    alt,
    caption,
    orientation = "landscape",
  }: {
    src: string;
    alt: string;
    caption: string;
    orientation?: "portrait" | "landscape";
  }) => (
    <Box
      component="figure"
      sx={{ m: 0, my: 4, display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading="lazy"
        sx={{
          width: "100%",
          maxWidth: orientation === "portrait" ? "320px" : "560px",
          borderRadius: "10px",
          boxShadow:
            theme.palette.mode === "dark"
              ? "0 8px 24px rgba(0,0,0,0.4)"
              : "0 8px 24px rgba(0,0,0,0.12)",
          objectFit: "cover",
        }}
      />
      <Typography
        component="figcaption"
        variant="body2"
        sx={{
          mt: 1.5,
          color: theme.palette.text.secondary,
          fontStyle: "italic",
          textAlign: "center",
          maxWidth: "50ch",
        }}
      >
        {caption}
      </Typography>
    </Box>
  );

  return (
    <Box
      component={motion.main}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      sx={{
        minHeight: "100vh",
        maxWidth: "1200px",
        margin: "0 auto",
        padding: { xs: "2rem", md: "4rem" },
        color: theme.palette.text.primary,
        position: "relative",
        zIndex: 1,
      }}
    >
      <Navbar />

      <Box sx={{ maxWidth: "800px", mx: "auto" }}>
      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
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
          My Summer at EY
        </Typography>
        <Typography component="p" variant="body1" sx={{ ...proseSx, mb: 2.5 }}>
          I spent the summer of 2026 interning with EY's Tax Technology and
          Transformation (TTT) team in Chicago, primarily working on indirect
          tax projects.
        </Typography>
        <Typography component="p" variant="body1" sx={{ ...proseSx, mb: 2.5 }}>
          Coming from a software engineering background, I wasn't entirely
          sure what to expect from tax technology. I knew I'd be writing code
          and working with data, but I didn't realize how much engineering
          went into the systems and processes behind tax operations.
        </Typography>
        <Typography component="p" variant="body1" sx={proseSx}>
          Over eight weeks, I worked on everything from JavaScript automation
          and AI agents to taxability analysis and SAP implementation
          documentation. It was a different environment from what I was used
          to, and I got to learn quite a bit about how technology is applied
          in consulting.
        </Typography>

        {photo({
          src: "/images/ey/training-week-dinner.jpg",
          alt: "A group of interns at a dinner table during first week training, before the internship officially began.",
          caption:
            "Some of us during our first week of training.",
          orientation: "landscape",
        })}
      </Box>

      {sectionDivider}

      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
        <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          What I Worked On
        </Typography>
        <Typography component="p" variant="body1" sx={{ ...proseSx, mb: 4 }}>
          I got to contribute to several projects throughout the summer, each
          involving a different set of tools and problems.
        </Typography>

        {projects.map((project) => (
          <Box key={project.title} sx={{ mb: 4 }}>
            <Typography component="h3" variant="h6" sx={{ fontWeight: 600, mb: 1.5 }}>
              {project.title}
            </Typography>
            {project.paragraphs.map((paragraph) => (
              <Typography key={paragraph} component="p" variant="body1" sx={{ ...proseSx, mb: 2 }}>
                {paragraph}
              </Typography>
            ))}
          </Box>
        ))}
      </Box>

      {sectionDivider}

      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
        <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Looking Back
        </Typography>

        {lookingBack.map((paragraph) => (
          <Typography key={paragraph} component="p" variant="body1" sx={{ ...proseSx, mb: 2.5 }}>
            {paragraph}
          </Typography>
        ))}

        {photo({
          src: "/images/ey/intern-celebration-schools.jpg",
          alt: "Specialty Tax interns lined up at the all-intern celebration, each wearing merch from their own school.",
          caption:
            "Specialty Tax interns at the all-intern celebration, representing our schools.",
          orientation: "portrait",
        })}
      </Box>

      {sectionDivider}

      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
        <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          The People
        </Typography>

        {photo({
          src: "/images/ey/ttt-team-dinner.jpg",
          alt: "The TTT team at a dinner in Chicago.",
          caption:
            "Dinner with the Chicago TTT team.",
          orientation: "landscape",
        })}

        <Typography component="p" variant="body1" sx={{ ...proseSx, mb: 2.5 }}>
          One of the best parts of the summer was getting to know the people I
          worked with. I was fortunate to have teammates who took the time to
          explain things, answer my questions, review my work, and help me
          understand an industry I knew very little about when I started.
        </Typography>
        <Typography component="p" variant="body1" sx={proseSx}>
          I also met a great group of fellow interns. Between training,
          working on projects, exploring Chicago, and hanging out after work,
          we made some really good memories.
        </Typography>

        {photo({
          src: "/images/ey/ticket-to-ride.jpg",
          alt: "A few interns playing Ticket to Ride around a table.",
          caption: "A game of Ticket to Ride with fellow interns.",
          orientation: "portrait",
        })}
      </Box>

      {sectionDivider}

      <Box component="section" sx={{ mb: { xs: 5, md: 6 } }}>
        {photo({
          src: "/images/ey/cassie-last-day.jpg",
          alt: "Zekarias and a co-intern smiling together on their last day working together.",
          caption: "Last day working together.",
          orientation: "portrait",
        })}
        <Typography
          component="p"
          variant="body1"
          sx={{
            ...proseSx,
            fontSize: "1.1rem",
            fontWeight: 500,
          }}
        >
          Eight weeks went by quickly. I'm grateful for the experience, the
          people I met, and everything I got to work on. To everyone who made
          the summer memorable, thank you. Hope we cross paths again!
        </Typography>
      </Box>
      </Box>
    </Box>
  );
};

export default EYInternship;
