import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import Motion from "@/components/Motion";

export const metadata: Metadata = {
  title: "Ensaf Justice Law | Experienced Lawyers, Proven Results",
  description:
    "Ensaf is a full-service law firm covering criminal, corporate, family, real estate, personal injury and health care law. Book a free consultation.",
};

export const viewport: Viewport = { themeColor: "#314e52" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Motion>{children}</Motion>
      </body>
    </html>
  );
}
