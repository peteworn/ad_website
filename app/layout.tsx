import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Advice Designer — The Intelligent Advice Platform",
  description:
    "Create, present, and review financial advice in a fraction of the time. The industry's first intelligent platform purpose-built for Australian financial advisers.",
  openGraph: {
    title: "Advice Designer — The Intelligent Advice Platform",
    description:
      "Create, present, and review financial advice in a fraction of the time.",
    url: "https://www.advicedesigner.com",
    siteName: "Advice Designer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
