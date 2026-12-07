"use client"

import Sidebar from "@/app/components/dashboard/sidebar/Sidebar";
import Loading from "@/app/components/loading/Loading";
import Topbar from "@/app/components/dashboard/topbar/Topbar";
import RouteTopbar from "@/app/components/dashboard/topbar/RouteTopbar";
import { Account } from "@/app/lib/types";
import { Suspense, useEffect, useState } from "react";
import { requireUser } from "@/app/lib/calls";
import { DashboardProvider } from "@/app/components/context/DashboardContext";
import { getAccentColor } from "@/app/lib/settings";
import { usePathname } from "next/navigation";
import RouteLoading from "@/app/components/loading/RouteLoading";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

    const pathname = usePathname();

    const [user, setUser] = useState<Account | null>(null);
    const [siteColor, setSiteColor] = useState(getAccentColor(null));
    const [open, setOpen] = useState(false);
    const [topBar, setTopBar] = useState("Dashboard");

    useEffect(() => {

        setOpen(localStorage.getItem("sidebar_open") === "true");

        (async () => {

            const freshUser = await requireUser();

            setUser(freshUser);
            setSiteColor(getAccentColor(freshUser));

        })();

    }, []);

    if (!user) return null;

    return (

        <DashboardProvider value={{ user, setUser, siteColor, setSiteColor, setTopBar }}>

            <div className="flex flex-row">

                {user && <Sidebar user={user} open={open} setOpen={setOpen} />}

                <div className="flex flex-col w-full h-full">

                    <Suspense fallback={<Topbar text={topBar} open={open} setOpen={setOpen} />}>

                        <RouteTopbar open={open} setOpen={setOpen} topBar={topBar} />

                    </Suspense>

                    {children}

                </div>

            </div>

            <Suspense fallback={null}>

                <RouteLoading seconds={0.4} />

            </Suspense>

        </DashboardProvider>

    )

}