import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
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
    default: "Ruchi Indian Takeaway | Doncaster — British Bangladeshi & Indian Cuisine",
    template: "%s | Ruchi Indian Takeaway",
  },
  description:
    "Family-run British Bangladeshi & Indian takeaway in Belle Vue, Doncaster. Explore 115+ freshly prepared dishes from Chef Akbar's kitchen. 10% off collection over £20.",
  keywords: [
    "Ruchi Indian Takeaway",
    "Indian takeaway Doncaster",
    "Belle Vue takeaway",
    "British Bangladeshi cuisine",
    "DN4 5EQ",
    "curry delivery Doncaster",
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
      </head>
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
