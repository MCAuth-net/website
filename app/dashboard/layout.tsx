"use client"

import Sidebar from "@/app/components/dashboard/sidebar/Sidebar";
import Loading from "@/app/components/loading/Loading";
import Topbar from "@/app/components/dashboard/topbar/Topbar";
import { Account } from "@/app/lib/types";
import {Suspense, useEffect, useState} from "react";
import {getUser, requireUser} from "@/app/lib/calls";
import { usePathname } from "next/navigation";
import { DashboardProvider } from "@/app/components/context/DashboardContext";
import { getAccentColor } from "@/app/lib/settings";
import RouteTopbar from "@/app/components/dashboard/topbar/RouteTopbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

    const [user, setUser] = useState<Account | null>(null);
    const [siteColor, setSiteColor] = useState(getAccentColor(user));
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {

        setOpen(localStorage.getItem("sidebar_open") === "true");

        (async () => {

            const freshUser = await getUser();

            setUser(freshUser);
            setSiteColor(getAccentColor(freshUser));

        })();

    }, [])

    if (!user) return null;

    return (

        <>

            <DashboardProvider value={{ user, setUser, siteColor, setSiteColor }}>

                <div className={"flex flex-row"}>

                    <Sidebar user={user} open={open} setOpen={setOpen} />

                    <div className={`flex flex-col w-full h-full`}>

                        <Suspense fallback={<Topbar text="Dashboard" open={open} setOpen={setOpen} />}>

                            <RouteTopbar open={open} setOpen={setOpen} />

                        </Suspense>

                        { children }

                    </div>

                </div>

                <Loading seconds={0.4} />

            </DashboardProvider>

        </>

    )

}