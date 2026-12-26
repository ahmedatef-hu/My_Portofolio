import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./styles.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E5E3DC",
};

export const metadata: Metadata = {
  title: "Ahmed Atef — Full-Stack Developer | ASP.NET Core & React.js",
  description:
    "Results-driven Full-Stack Developer specializing in building scalable web applications and RESTful APIs using ASP.NET Core, Node.js, React.js, and SQL Server.",
  icons: {
    icon: [
      { url: "/images/opt/favicon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/images/opt/favicon-180.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/images/opt/favicon-64.png",
    apple: { url: "/images/opt/favicon-180.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body
        className="bg-brand text-Primary antialiased overflow-x-clip"
        suppressHydrationWarning
      >
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
