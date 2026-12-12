import type { Metadata } from "next";
import { Geist, Geist_Mono, Google_Sans, Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { getIfUser } from "@/lib/calls";
import {Suspense} from "react";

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

export const metadata: Metadata = {
    title: "MCAuth",
    description: "what here",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

    return (

        <html
            lang="en"
            className={`${googleSans.variable} ${instrumentSans.variable} ${schibstedGrotesk.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
        >
        <body className="min-h-full flex flex-col">

        <Suspense fallback={null}>
            <UserProviders>{children}</UserProviders>
        </Suspense>

        </body>
        </html>

    );

}

async function UserProviders({ children }: { children: React.ReactNode }) {

    const user = await getIfUser();

    return <Providers initialUser={user}>{children}</Providers>;

}