import type { ReactNode } from "react";
import { Provider } from "@/lib/store";
import { Shell } from "@/components/shell";
import "./globals.css";
export const metadata = { title: "HireSphere" };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className="dark" suppressHydrationWarning>
    <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=Manrope:wght@400;600;800&display=swap"/></head>
    <body><Provider><Shell>{children}</Shell></Provider></body>
  </html>;
}
