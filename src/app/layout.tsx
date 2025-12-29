import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Marketing Assessment | Creativism",
  description: "Quiz assessment untuk mengukur kematangan digital marketing bisnis Anda. Dapatkan rekomendasi personalisasi untuk meningkatkan strategi digital marketing.",
  keywords: "digital marketing, assessment, quiz, bisnis, strategi marketing",
  authors: [{ name: "Creativism" }],
  openGraph: {
    title: "Digital Marketing Assessment",
    description: "Ukur kematangan digital marketing bisnis Anda dan dapatkan rekomendasi personalisasi",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
