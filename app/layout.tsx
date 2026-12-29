import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { ArrowUpRight, LayoutGrid } from "lucide-react";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "post. — Email templates",
  description: "Find, preview, and send email templates.",
};

const RootLayout = ({ children }: LayoutProps<"/">) => (
  <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
    <body className="flex min-h-screen flex-col font-sans selection:bg-primary/15">
      <a href="#main-content" className="sr-only z-50 rounded-xl bg-primary p-4 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <header className="border-b bg-card">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="post. home" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><ArrowUpRight className="size-5" strokeWidth={2.5} /></span>
            <span className="text-[28px] font-semibold tracking-[-1.5px]">post<span className="text-primary">.</span></span>
          </Link>
          <Link href="/" className="flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-xs font-medium text-primary transition-colors hover:bg-primary/12"><LayoutGrid className="size-3.5" /> Templates</Link>
        </div>
      </header>
      {children}
    </body>
  </html>
);

export default RootLayout;
