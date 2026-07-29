import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diarch RCC & Paint | Concrete, Colour & Craft",
  description: "Diarch RCC & Paint delivers considered RCC construction, exterior paint and interior finishes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
