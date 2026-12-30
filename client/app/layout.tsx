import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "TrustMe | Dashboard", description: "Your brokerage marketplace dashboard" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
