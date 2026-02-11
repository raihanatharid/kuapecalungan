import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import TopNav from "@/components/TopNav";

export const metadata: Metadata = {
  title: "KUA Pecalungan - Kantor Urusan Agama",
  description: "Website resmi KUA Pecalungan untuk informasi fiqih, layanan nikah, dan konsultasi keagamaan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-gray-50">
        <TopNav />
        <main className="min-h-screen pb-20 md:pb-8">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
