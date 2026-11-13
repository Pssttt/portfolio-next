import type { Metadata } from "next";
import localFont from "next/font/local";
import { CustomCursor } from "@/components/CustomCursor";
import { Providers } from "@/components/Providers";
import { StatusLine } from "@/components/StatusLine";
import "./globals.css";

const hack = localFont({
  src: [
    {
      path: "../../public/fonts/hack-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/hack-bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-hack",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://terminal.psstee.me"),
  title: "Pyae Sone Shin Thant - Platform / DevOps Engineer",
  description:
    "CS student and Platform / DevOps engineer. Six-month Platform / DevOps internship at social.plus (AWS, Terraform, Kubernetes, Grafana); runs a self-hosted k3s platform with 30+ apps.",
  authors: [{ name: "Pyae Sone Shin Thant" }],
  keywords: [
    "Platform Engineer",
    "DevOps",
    "SRE",
    "Kubernetes",
    "Terraform",
    "Backend Developer",
    "Computer Science",
    "React",
    "Node.js",
    "Docker",
    "AWS",
    "social.plus",
  ],
  openGraph: {
    title: "Pyae Sone Shin Thant - Platform / DevOps Engineer",
    description:
      "CS student and Platform / DevOps engineer: AWS, Terraform, Kubernetes, GitOps and observability.",
    type: "website",
    url: "https://terminal.psstee.me",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pyae Sone Shin Thant - Platform / DevOps Engineer",
    description:
      "CS student and Platform / DevOps engineer: AWS, Terraform, Kubernetes, GitOps and observability.",
    creator: "@pssteee",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pyae Sone Shin Thant",
    url: "https://psstee.me",
    sameAs: ["https://github.com/Pssttt", "https://twitter.com/pssteee"],
    jobTitle: "Platform / DevOps Engineer",
    description:
      "CS student and Platform / DevOps engineer: AWS, Terraform, Kubernetes, GitOps and observability.",
    knowsAbout: [
      "Platform Engineering",
      "DevOps",
      "Kubernetes",
      "Terraform",
      "AWS",
      "Argo CD",
      "Prometheus",
      "Backend Development",
    ],
  };

  return (
    <html lang="en" className={hack.variable} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#1e1e2e" />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD built from static site data
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <Providers>
          <CustomCursor />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Skip to main content
          </a>
          {children}
          <StatusLine />
        </Providers>
      </body>
    </html>
  );
}
