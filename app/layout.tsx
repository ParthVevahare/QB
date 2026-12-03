import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QB — Question Bank",
  description: "Your personal programming practice workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}