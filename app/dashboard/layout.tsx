"use client"

import Sidebar from "@/components/dashboard/sidebar/Sidebar";
import Topbar from "@/components/dashboard/topbar/Topbar";
import RouteTopbar from "@/components/dashboard/topbar/RouteTopbar";
import RouteLoading from "@/components/loading/RouteLoading";
import { Account } from "@/lib/types";
import { Suspense, useEffect, useState } from "react";
import { requireUser } from "@/lib/calls";
import { DashboardProvider } from "@/components/context/DashboardContext";
import { getAccentColor } from "@/lib/settings";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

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

            <div className="flex flex-row md:h-full">

                {user && <Sidebar user={user} open={open} setOpen={setOpen} />}

                <div className="flex flex-col w-full h-screen">

                    <Suspense fallback={<Topbar text={topBar} open={open} setOpen={setOpen} />}>

                        <RouteTopbar open={open} setOpen={setOpen} topBar={topBar} />

                    </Suspense>

                    <div className={"overflow-y-scroll h-full"}>

                        {children}

                    </div>

                </div>

            </div>

            <Suspense fallback={null}>

                <RouteLoading seconds={0.4} />

            </Suspense>

        </DashboardProvider>

    )

}