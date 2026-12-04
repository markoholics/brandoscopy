import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrandoScopy · Brand atelier, Mumbai",
  description: "An independent brand atelier in Mumbai, founded by Mohammad H. Rahman. We sculpt personal and luxury brands.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
