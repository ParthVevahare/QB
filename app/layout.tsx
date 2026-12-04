import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPM Question Bank",
  description: "Your personal programming practice workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (localStorage.getItem("qb-theme") === "dark") document.documentElement.dataset.theme = "dark"; } catch {}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
