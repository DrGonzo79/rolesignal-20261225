import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoleSignal — AI-era work sample builder",
  description: "Build role-specific take-homes that reward judgment, not polished output."
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
