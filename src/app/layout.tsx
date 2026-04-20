import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Edwar Hércules — Full Stack Developer & Ingeniero Eléctrico",
    template: "%s | Edwar Hércules",
  },
  description:
    "Portafolio de Edwar Hércules, Ingeniero Eléctrico y Full Stack Developer de Honduras. Especializado en Java, Spring Boot, React, Next.js, Docker, Google Cloud y automatización con Apache Airflow.",
  keywords: [
    "Edwar Hércules",
    "Full Stack Developer",
    "Ingeniero Eléctrico",
    "Honduras",
    "Java Developer",
    "Spring Boot",
    "React Developer",
    "Next.js",
    "Docker",
    "Google Cloud",
    "Apache Airflow",
    "portafolio",
    "desarrollador web",
    "backend developer",
  ],
  authors: [{ name: "Edwar Hércules", url: "https://edwarhercules.site" }],
  creator: "Edwar Hércules",
  publisher: "Edwar Hércules",
  metadataBase: new URL("https://edwarhercules.site"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_HN",
    url: "https://edwarhercules.site",
    siteName: "Edwar Hércules — Portafolio",
    title: "Edwar Hércules — Full Stack Developer & Ingeniero Eléctrico",
    description:
      "Ingeniero Eléctrico y Full Stack Developer de Honduras. Proyectos con Java, Spring Boot, React, Docker y Cloud. Disponible para proyectos freelance.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Edwar Hércules — Full Stack Developer & Ingeniero Eléctrico",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Edwar Hércules — Full Stack Developer & Ingeniero Eléctrico",
    description:
      "Ingeniero Eléctrico y Full Stack Developer de Honduras. Proyectos con Java, Spring Boot, React, Docker y Cloud.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [{ rel: "manifest", url: "/site.webmanifest" }],
  },
  verification: {
    google: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Font Awesome — Next.js metadata no maneja CSS externos de CDN */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
