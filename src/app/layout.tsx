import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "VOXORA AI — Voice Studio", description: "Dein KI-Audio-Workspace für natürliche Stimmen." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="de"><body>{children}</body></html>; }