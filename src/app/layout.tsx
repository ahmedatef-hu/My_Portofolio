import type { Metadata } from "next";
import { Big_Shoulders, Poppins } from "next/font/google";
import Script from "next/script";
import "./styles.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-soldier",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahmed Atef — Full-Stack Developer | ASP.NET Core & React.js",
  description:
    "Results-driven Full-Stack Developer specializing in building scalable web applications and RESTful APIs using ASP.NET Core, Node.js, React.js, and SQL Server.",
  icons: {
    icon: [
      { url: "/assets/aistudio/image_10777e80.png", type: "image/png" },
    ],
    shortcut: "/assets/aistudio/image_10777e80.png",
    apple: { url: "/assets/aistudio/image_10777e80.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${bigShoulders.variable}`}>
      <body className="bg-brand text-Primary antialiased overflow-x-clip">
        {children}
        <Script
          src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
