import type { ReactNode } from "react";
import "./globals.css";

export const metadata = { title: "TrustMe | Dashboard", description: "Your brokerage marketplace dashboard" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en">
          <head>
            <title>{metadata.title}</title>
            <meta name="description" content={metadata.description} />
          </head>
          <body>
            {children}
          </body>
        </html>;
}
