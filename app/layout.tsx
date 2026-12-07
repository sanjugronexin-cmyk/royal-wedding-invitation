import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const invitationSerif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "500", style: "italic" },
  ],
  variable: "--font-invitation-serif",
});

const invitationScript = localFont({
  src: "./fonts/allura.woff2",
  weight: "400",
  variable: "--font-invitation-script",
});

export const metadata: Metadata = {
  title: "Royal Wedding Invitation",
  description: "You are cordially invited to the wedding ceremony.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${invitationSerif.variable} ${invitationScript.variable}`}>
        {children}
      </body>
    </html>
  );
}
