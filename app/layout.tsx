import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./component/navbar";
import BackgroundProvider from "./component/background-provider";

export const metadata: Metadata = {
  title: "Family Tree",
  description: "A family tree application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BackgroundProvider>
          <main>
            {children}
          </main>
          <Navbar />
        </BackgroundProvider>
      </body>
    </html>
  );
}
