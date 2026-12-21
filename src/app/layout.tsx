import type { Metadata } from "next";
import "./globals.css";
import Sidestbar from "./components/Sidestbar";

export const metadata: Metadata = {
  title: "Help desk prototype",
  description: "An offline practice inbox with fictional conversations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased"
      >
         <Sidestbar/>
        {children}
      </body>
    </html>
  );
}
