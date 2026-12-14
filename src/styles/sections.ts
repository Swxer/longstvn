import type { SxProps, Theme } from "@mui/material/styles";

/** Shared heading styles for the content sections. */
export const sectionTitleSx: SxProps<Theme> = {
  mb: 1.5,
  color: "#fff",
  fontFamily: '"Jersey 15", sans-serif',
  fontSize: { xs: "2rem", md: "2.75rem" },
  lineHeight: 1.1,
  textAlign: "center",
  textShadow:
    "0 0 6px rgba(37,171,204,.85), 0 0 20px rgba(37,171,204,.45), 0 0 40px rgba(50,5,252,.35)",
};

export const sectionLedeSx: SxProps<Theme> = {
  mx: "auto",
  mb: { xs: 5, md: 6 },
  maxWidth: 560,
  color: "rgba(193,255,228,.8)",
  fontSize: ".95rem",
  textAlign: "center",
};
