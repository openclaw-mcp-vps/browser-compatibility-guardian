import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Browser Compatibility Guardian",
  description: "Tests site compatibility across all browser engines. Automated testing for Chrome, Firefox, Safari, Pale Moon, Waterfox, and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a426d8b0-a50b-4112-9342-c618ced0e7f7"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
