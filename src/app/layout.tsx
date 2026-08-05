import type { Metadata } from "next";
import "./styles.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Ahmed Atef - Front-end Developer",
  description: "16-year-old passionate developer creating modern, responsive web experiences with cutting-edge technologies and creative design solutions.",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', sizes: '16x16', type: 'image/png' },
    ],
    apple: { url: '/favicon.svg', sizes: '180x180' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        <Script 
          src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"
          strategy="beforeInteractive"
        />
        <Script 
          src="https://cdn.emailjs.com/dist/email.min.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
