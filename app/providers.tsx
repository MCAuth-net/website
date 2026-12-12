"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { LayoutProvider } from "@/components/context/LayoutContext";
import { getAccentColor } from "@/lib/settings";
import type { Account } from "@/lib/types";

export function Providers({ initialUser, children }: { initialUser: Account | null; children: ReactNode; }) {

    const [user, setUser] = useState<Account | null>(initialUser);
    const [siteColor, setSiteColor] = useState(() => getAccentColor(initialUser));

    useEffect(() => {

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(initialUser);
        setSiteColor(getAccentColor(initialUser));

    }, [initialUser]);

    return (

        <>

            {user ? (

                <LayoutProvider value={{ user, setUser, siteColor, setSiteColor }}>

                    {children}

                </LayoutProvider>

            ) : (

                children

            )}

            <Toaster
                position="bottom-right"
                toastOptions={{
                    duration: 4000,
                    className: "border border-[#2e2e2e]",
                    style: {
                        background: "#1a1a1a",
                        color: "#fff",
                        borderRadius: "10px",
                        padding: "12px 16px",
                    },
                    success: {
                        duration: 3000,
                        iconTheme: { primary: "#22c55e", secondary: "#fff" },
                    },
                    error: {
                        duration: 6000,
                        iconTheme: { primary: "#dc2626", secondary: "#fff" },
                    },
                }}

            />

        </>

    );

}