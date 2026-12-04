"use client"

import Sidebar from "@/app/components/dashboard/sidebar/Sidebar";
import Topbar from "@/app/components/dashboard/topbar/Topbar";
import Loading from "@/app/components/loading/Loading";
import { useEffect, useState } from "react";
import { Account } from "@/app/lib/types";
import { requireUser } from "@/app/lib/calls";
import SettingsContent from "@/app/components/dashboard/content/SettingsContent";
import ServicesContent from "@/app/components/dashboard/content/ServicesContent";

export default function Dashboard() {

    const [user, setUser] = useState<Account | null>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {

        setOpen(localStorage.getItem("sidebar_open") === "true");

        void requireUser().then(setUser);

    }, [])

    if (!user) return null;

    return (

        <>

            <div className={"flex flex-row"}>

                <Sidebar user={user} open={open} setOpen={setOpen} />

                <div className={`flex flex-col w-full h-screen overflow-y-auto`}>

                    <Topbar text={"Services"} open={open} setOpen={setOpen} />

                    <ServicesContent user={user} setUser={setUser} />

                </div>

            </div>

            <Loading seconds={0.3} />

        </>

    )

}