import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Toaster } from "sonner";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { SiteChrome } from "@/components/site-chrome";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agriflow-drab.vercel.app"),
  title: {
    default: "AgriFlow — Agriculture & Farm Product Processing",
    template: "%s | AgriFlow",
  },
  description:
    "Connecting farms to processors. Fresh produce, transparent supply chains, and cutting-edge agricultural technology.",
  keywords: [
    "agriculture",
    "farm products",
    "food processing",
    "Nigeria agriculture",
    "cold storage",
    "grain milling",
    "agricultural marketplace",
  ],
  openGraph: {
    type: "website",
    siteName: "AgriFlow",
    title: "AgriFlow — Agriculture & Farm Product Processing",
    description:
      "Connecting farms to processors. Fresh produce, transparent supply chains, and cutting-edge agricultural technology.",
    images: [{ url: "/images/og-maize.jpg", width: 1200, height: 630, alt: "Maize field at sunrise" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgriFlow — Agriculture & Farm Product Processing",
    description:
      "Connecting farms to processors. Fresh produce, transparent supply chains, and cutting-edge agricultural technology.",
    images: ["/images/og-maize.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-surface font-sans text-fg">
        <SiteChrome header={<Navigation />} footer={<Footer />}>
          {children}
        </SiteChrome>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--color-surface-raised)",
              border: "1px solid var(--color-border)",
              color: "var(--color-fg)",
            },
          }}
        />
      </body>
    </html>
  );
}
