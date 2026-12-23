// app/layout.tsx

import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { DEFAULT_THEME_MODE, SYSTEM_DARK_THEME_QUERY, THEME_STORAGE_KEY } from "@/lib/config/theme";
import {
  PROFILE_CANONICAL_URL,
  serializeStructuredProfileData,
} from "@/lib/ats/structuredProfile";
import "./colors.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE_CANONICAL_URL),
  title: "Magnus Eriksson",
  description:
    "Professional profile for Magnus Eriksson, covering experience, skills, education and contact information.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Magnus Eriksson",
    description:
      "Professional profile for Magnus Eriksson, covering experience, skills, education and contact information.",
    url: "/",
    siteName: "Magnus Eriksson",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 627,
        alt: "Magnus Eriksson",
      },
    ],
  },
};

const THEME_INITIALIZATION_SCRIPT = `
(function () {
  var themeMode = ${JSON.stringify(DEFAULT_THEME_MODE)};
  try {
    var stored = window.localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (stored === "system" || stored === "light" || stored === "dark") {
      themeMode = stored;
    }
  } catch (error) {
    // Storage can be blocked; use the system preference.
  }
  var dark = themeMode === "dark" ||
    (themeMode === "system" && window.matchMedia(${JSON.stringify(SYSTEM_DARK_THEME_QUERY)}).matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INITIALIZATION_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeStructuredProfileData() }}
        />
      </head>
      <body><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
