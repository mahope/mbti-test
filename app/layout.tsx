import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { UMAMI_BEFORE_SEND, UMAMI_DOMAINS, UMAMI_SRC, UMAMI_WEBSITE_ID } from "@/lib/umami";

export const metadata: Metadata = {
  title: "MBTI Personlighedstest - Spejderkursus",
  description: "Tag en hurtig MBTI personlighedstest og få dit resultat med det samme",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da">
      <body className="antialiased pb-16">
        {children}
        <Footer />
        {process.env.NODE_ENV === "production" && (
          <>
            {/* Skal findes, før trackeren sender den første sidevisning. */}
            <script dangerouslySetInnerHTML={{ __html: UMAMI_BEFORE_SEND }} />
            <Script
              src={UMAMI_SRC}
              data-website-id={UMAMI_WEBSITE_ID}
              data-domains={UMAMI_DOMAINS}
              data-before-send="umamiBeforeSend"
              strategy="afterInteractive"
            />
          </>
        )}
      </body>
    </html>
  );
}
