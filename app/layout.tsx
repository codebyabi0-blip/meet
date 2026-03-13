import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner"
import '@stream-io/video-react-sdk/dist/css/styles.css' // steam-io video-react-sdk css styling file code 
import "react-datepicker/dist/react-datepicker.css"; // Date picker css file 


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Meet",
  description: "Connecting You To Your Loved Ones !",
  icons:'./icons/logo.svg'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClerkProvider>
      <body
        className={`${geistSans.variable} bg-[#161925] ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
      </ClerkProvider>
    </html>
  );
}
