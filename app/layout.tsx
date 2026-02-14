import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PosBlockCrypto - Next-Generation Blockchain Staking Platform",
  description: "Secure, scalable, and efficient proof-of-stake infrastructure for the future of decentralized finance",
  keywords: ["blockchain", "cryptocurrency", "staking", "pos", "defi"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
