import type { SxProps, Theme } from "@mui/material/styles";

/** Shared heading styles for the content sections. */
export const sectionTitleSx: SxProps<Theme> = {
  mb: 1.5,
  color: "#fff",
  fontFamily: '"Jersey 15", sans-serif',
  fontSize: { xs: "2rem", md: "2.75rem" },
  fontWeight: 400,
  lineHeight: 1.1,
  textAlign: "center",
  textRendering: "optimizeSpeed",
  textShadow:
    "0 0 6px rgba(37,171,204,.85), 0 0 20px rgba(37,171,204,.45), 0 0 40px rgba(50,5,252,.35)",
};
