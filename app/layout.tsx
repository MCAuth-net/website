import type {Metadata, Viewport} from "next";
import { Geist, Geist_Mono, Google_Sans, Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { getIfUser } from "@/lib/calls";
import {Suspense} from "react";
import localFont from "next/font/local";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const googleSans = Google_Sans({
    variable: "--font-google-sans",
    subsets: ["latin"],
    adjustFontFallback: false,
    fallback: ["Helvetica", "Arial", "sans-serif"],
});

const instrumentSans = Instrument_Sans({
    variable: "--font-instrument-sans",
    subsets: ["latin"],
});

const schibstedGrotesk = Schibsted_Grotesk({
    variable: "--font-schibsted-grotesk",
    subsets: ["latin"],
});

const minecraftTen = localFont({
    src: "../public/assets/fonts/Minecraft-Tenv2.woff2",
    variable: "--font-minecraft-ten",
    weight: "400",
    style: "normal",
    display: "swap",
});

const materialSymbols = localFont({
    src: "../public/assets/fonts/material-symbols-outlined.woff2",
    variable: "--font-material-symbols",
    weight: "100 700",
    style: "normal",
    display: "block",
});

export const metadata: Metadata = {
    metadataBase: new URL(
        "https://mcauth.net"
    ),
    title: "MCAuth",
    description: "MCAuth is a platform made for website owners, and discord server owners to validate their users' Minecraft accounts.",

};

export const viewport: Viewport = {
    themeColor: "#3c8527",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${googleSans.variable} ${instrumentSans.variable} ${schibstedGrotesk.variable} ${geistSans.variable} ${geistMono.variable} ${minecraftTen.variable} ${materialSymbols.variable} h-full antialiased dark`}
        >
            <body className="min-h-full flex flex-col">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}