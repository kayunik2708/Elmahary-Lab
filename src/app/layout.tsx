import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://elmahary-lab.vercel.app"),
  title: {
    default: "Elmahary Lab — Thoughtful digital solutions",
    template: "%s | Elmahary Lab",
  },
  description:
    "Abdulmalik Abduljeleel — Multidisciplinary digital professional combining quantitative analysis, video editing, and AI automation to solve practical problems. Based in Lagos, Nigeria.",
  openGraph: {
    title: "Elmahary Lab — Thoughtful digital solutions",
    description:
      "Analytical thinking, creative production, and AI-assisted workflows for practical problems. Independent practice in Lagos, Nigeria.",
    url: "https://elmahary-lab.vercel.app",
    siteName: "Elmahary Lab",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elmahary Lab — Thoughtful digital solutions",
    description:
      "Analytical thinking, creative production, and AI-assisted workflows for practical problems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
