import type { ReactNode } from "react";
import { Box, Divider, Link, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Navbar from "../Navbar";
import { contact } from "../../data/facts";
import { useFarewellStyles } from "./useFarewellStyles";

export const FarewellLayout = ({ children }: { children: ReactNode }) => {
  const { theme } = useFarewellStyles();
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
      <Box sx={{ maxWidth: "800px", mx: "auto" }}>{children}</Box>
    </Box>
  );
};

export const SectionDivider = () => {
  const { accent } = useFarewellStyles();
  return (
    <Divider
      sx={{
        my: { xs: 5, md: 7 },
        borderColor: accent,
        opacity: 0.25,
        maxWidth: "120px",
      }}
    />
  );
};

export const Photo = ({
  src,
  alt,
  caption,
  orientation = "landscape",
}: {
  src: string;
  alt: string;
  caption: string;
  orientation?: "portrait" | "landscape";
}) => {
  const { theme, dark } = useFarewellStyles();
  return (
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
          aspectRatio: orientation === "portrait" ? "3 / 4" : "4 / 3",
          borderRadius: "10px",
          boxShadow: dark ? "0 8px 24px rgba(0,0,0,0.4)" : "0 8px 24px rgba(0,0,0,0.12)",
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
};

export const Section = ({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) => {
  const { subtitleSx } = useFarewellStyles();
  return (
    <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
      <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: subtitle ? 1 : 3 }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography component="p" variant="body1" sx={subtitleSx}>
          {subtitle}
        </Typography>
      )}
      {children}
    </Box>
  );
};

export const ContactBlock = () => {
  const { theme, accent } = useFarewellStyles();
  const rows = [
    { label: "Email", href: `mailto:${contact.email}`, text: contact.email, external: false },
    {
      label: "LinkedIn",
      href: contact.linkedin,
      text: contact.linkedin.replace(/^https?:\/\//, ""),
      external: true,
    },
  ];
  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        mt: 3,
        display: "grid",
        gridTemplateColumns: "auto 1fr",
        columnGap: 3,
        alignItems: "center",
      }}
    >
      {rows.map((row) => (
        <Box key={row.label} sx={{ display: "contents" }}>
          <Typography component="dt" variant="body2" sx={{ color: theme.palette.text.secondary }}>
            {row.label}
          </Typography>
          <Box component="dd" sx={{ m: 0, minWidth: 0, overflowWrap: "anywhere" }}>
            <Link
              href={row.href}
              target={row.external ? "_blank" : undefined}
              rel={row.external ? "noopener noreferrer" : undefined}
              sx={{
                color: accent,
                fontWeight: 500,
                textDecorationColor: "currentColor",
                textUnderlineOffset: "0.2em",
                display: "inline-flex",
                alignItems: "center",
                minHeight: 44,
              }}
            >
              {row.text}
            </Link>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export const PageFooter = ({ children }: { children: ReactNode }) => {
  const { theme, hairline } = useFarewellStyles();
  return (
    <Box component="footer" sx={{ pt: 3, borderTop: `1px solid ${hairline}` }}>
      <Typography component="p" variant="body2" sx={{ color: theme.palette.text.secondary, opacity: 0.85 }}>
        {children}
      </Typography>
    </Box>
  );
};
