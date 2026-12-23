import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import { JsonLdSchema } from "@/components/JsonLdSchema";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ruchi-theme');
    var mode = saved === 'dark' || saved === 'light' ? saved : 'light';
    document.documentElement.setAttribute('data-theme', mode);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export const metadata: Metadata = {
  title: {
    default: "Ruchi Blackpool | Indian Takeaway — British Bangladeshi & Indian Cuisine",
    template: "%s | Ruchi Blackpool",
  },
  description:
    "Family-run British Bangladeshi & Indian takeaway at 303-305 Squires Gate Lane, Blackpool, FY4 3RG. Explore 115+ freshly prepared dishes from Chef Akbar's kitchen. 10% off collection over £20.",
  keywords: [
    "Ruchi Blackpool",
    "Indian takeaway Blackpool",
    "Squires Gate Lane takeaway",
    "British Bangladeshi cuisine",
    "FY4 3RG",
    "curry delivery Blackpool",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLdSchema />
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
