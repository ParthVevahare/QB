import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./field.css";

export const metadata: Metadata = {
  title: "QB — Engineering Chemistry",
  description: "Browse FY BTech Engineering Chemistry papers (316U06C103), review solutions and track your progress."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              var mode;
              try { mode = localStorage.getItem("qb-theme"); } catch {}
              if (mode !== "light" && mode !== "dark") {
                mode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
              }
              document.documentElement.dataset.theme = mode;
            })();`,
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
