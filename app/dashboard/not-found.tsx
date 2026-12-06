"use client"

import Sidebar from "@/app/components/dashboard/sidebar/Sidebar";
import Topbar from "@/app/components/dashboard/topbar/Topbar";
import Loading from "@/app/components/loading/Loading";
import { useEffect, useState } from "react";
import { Account } from "@/app/lib/types";
import { requireUser } from "@/app/lib/calls";
import { getAccentColor } from "@/app/lib/settings";
import {useDashboard} from "@/app/components/context/DashboardContext";

export default function NotFound() {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    useEffect(() => {

        setTopBar("Not Found");

    }, [setTopBar]);

    if (!user) return null;

    return (

        <>

            <div className={"lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <h1 className={"lg:text-5xl text-4xl font-semibold"}>Page not <span className={`text-[#${getAccentColor(user)}]`}>found</span></h1>
                <p className={"text-white/70"}>This page does not exist, or is still under development. Check back soon!</p>

            </div>


        </>

    )

}