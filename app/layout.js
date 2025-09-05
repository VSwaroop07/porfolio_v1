import "./globals.css";
import Navbar from "@/components/navbar"
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets : ["latin"],
  weight: ["500", "600"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={poppins.className}
      >
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
