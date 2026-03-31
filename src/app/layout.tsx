import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sewa Mobil Malang Terpercaya - KDS Trans | Harga Terjangkau & Armada Terawat",
  description:
    "Sewa mobil Malang murah & terpercaya ✓ Armada terawat ✓ Driver profesional ✓ Layanan 24 jam ✓ Paket wisata Bromo & Batu. Hubungi KDS Trans sekarang!",
  keywords:
    "sewa mobil malang, rental mobil malang, sewa mobil malang murah, travel malang, paket wisata bromo malang, sewa hiace malang, sewa innova malang, kdstrans",
  openGraph: {
    title: "Sewa Mobil Malang Terpercaya - KDS Trans",
    description:
      "Armada terawat, driver profesional, layanan 24 jam. Hubungi KDS Trans sekarang!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
