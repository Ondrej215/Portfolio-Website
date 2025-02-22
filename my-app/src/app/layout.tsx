import type { Metadata } from "next";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import githubLogo from "@/assets/github-mark-white.png"
import linkedinLogo from "@/assets/In-White-26-╬ô├ñ├│@2x.png"

export const metadata: Metadata = {
  title: "Ondrej Portfolio",
  description: "Programming projects portfolio by Ondrej",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className="text-white flex flex-col min-h-screen">
        <main className="flex-grow">{children}</main> {}
        <br></br>
        <footer
  className="flex justify-between items-center py-4 text-sm mt-auto"
  style={{ backgroundColor: "#1A1C1D" }}
>
  <div className="flex-grow text-center">
    <span style={{ marginLeft: "30px" }}>
      © {new Date().getFullYear()} Ondrej Vamos. All rights reserved.
    </span>
  </div>
  <div className="flex space-x-4 pr-4">
    <Link href="https://www.linkedin.com/in/ondrej-vamos-aba568336/" target="_blank">
      <Image src={linkedinLogo} alt="LinkedIn" width={40} height={40} />
    </Link>
    <Link href="https://github.com/Ondrej215" target="_blank">
      <Image src={githubLogo} alt="GitHub" width={30} height={30} />
    </Link>
  </div>
</footer>

      </body>
    </html>
  );
}
