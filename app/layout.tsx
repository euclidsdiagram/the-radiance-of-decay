import type { Metadata } from "next";
import ConsoleHandshake from "./components/ConsoleHandshake";
import ScrollProgress from "./components/ScrollProgress";
import StageIndicator from "./components/StageIndicator";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE RADIANCE OF DECAY",
  description:
    "Planetary decay log — a clinical observation of the five stages of ecological grief.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-ink text-bone">
        <ScrollProgress />
        <StageIndicator />
        <ConsoleHandshake />
        {children}
      </body>
    </html>
  );
}
