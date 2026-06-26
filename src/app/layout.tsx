import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Helados Tazacorte — Helados Artesanales de La Palma",
    template: "%s | Helados Tazacorte",
  },
  description:
    "Helados Tazacorte, la heladería artesanal de referencia en La Palma, Islas Canarias. Descubre nuestros sabores únicos elaborados con ingredientes naturales y la esencia de la isla.",
  keywords: [
    "helados artesanales",
    "Tazacorte",
    "La Palma",
    "Islas Canarias",
    "heladería",
    "gelato",
    "helados naturales",
    "sabores exóticos",
  ],
  authors: [{ name: "Helados Tazacorte" }],
  creator: "Helados Tazacorte",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://heladostazacorte.com",
    title: "Helados Tazacorte — Helados Artesanales de La Palma",
    description:
      "La heladería artesanal de referencia en La Palma. Sabores únicos elaborados con ingredientes naturales.",
    siteName: "Helados Tazacorte",
  },
  twitter: {
    card: "summary_large_image",
    title: "Helados Tazacorte",
    description:
      "Helados artesanales elaborados con los mejores ingredientes naturales de La Palma, Islas Canarias.",
  },
  robots: {
    index: true,
    follow: true,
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
