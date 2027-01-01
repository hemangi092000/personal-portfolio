
import type { Metadata } from "next";
import "./globals.css";
import "./journal.css";

export const metadata: Metadata = {
  title: "Hemangi's World | A Little Corner of the Internet",
  description:
    "A little bit of code, a little bit of chaos, and a lot of curiosity. Explore Hemangi's world of technology, travel, books and everyday adventures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
