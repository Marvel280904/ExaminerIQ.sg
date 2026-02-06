import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ExaminerIQ — AI A-Level Essay Feedback",
    short_name: "ExaminerIQ",
    description:
      "AI-powered essay assessment aligned to Cambridge CIE, Edexcel, AQA, and OCR mark schemes. Examiner-grade AO1-AO4 feedback in 90 seconds.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#15C39A",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
