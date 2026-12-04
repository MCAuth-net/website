"use client"

import Sidebar from "@/app/components/dashboard/sidebar/Sidebar";
import DashboardContent from "@/app/components/dashboard/content/DashboardContent";
import Topbar from "@/app/components/dashboard/topbar/Topbar";
import Loading from "@/app/components/loading/Loading";
import OnBoarding from "@/app/components/dashboard/onboarding/OnBoarding";
import { Dispatch, SetStateAction, Suspense, useEffect, useState } from "react";
import { Account } from "@/app/lib/types";
import { requireUser } from "@/app/lib/calls";
import { useSearchParams } from "next/navigation";
import { getAccentColor } from "@/app/lib/settings";

function OnboardingGate({ user, setUser, siteColor, setSiteColor }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, siteColor: string, setSiteColor: Dispatch<SetStateAction<string>> }) {

    const searchParams = useSearchParams();
    const onboarding = searchParams.get("onboarding") === "true";

    if (!onboarding) return null;
    if (localStorage.getItem(`onboarding_done_${user.id}`) === "true") return null;

    return <OnBoarding user={user} setUser={setUser} siteColor={siteColor} setSiteColor={setSiteColor} />;

}

export default function Dashboard() {

    const [user, setUser] = useState<Account | null>(null);
    const [open, setOpen] = useState(false);
    const [siteColor, setSiteColor] = useState("");

    useEffect(() => {

        setOpen(localStorage.getItem("sidebar_open") === "true");

        void requireUser().then(setUser);

    }, [])

    useEffect(() => {

        setSiteColor(getAccentColor(user));

    }, [user]);

    if (!user) return null;

    return (

        <>

            <div className={"flex flex-row"}>

                <Sidebar user={user} open={open} setOpen={setOpen} />

                <div className={`flex flex-col w-full h-screen overflow-y-auto`}>

                    <Topbar text={"Dashboard"} open={open} setOpen={setOpen} />

                    <DashboardContent user={user} siteColor={siteColor} />

                </div>

            </div>

            <Suspense fallback={null}>

                <OnboardingGate user={user} setUser={setUser} siteColor={siteColor} setSiteColor={setSiteColor} />

            </Suspense>

            <Loading seconds={0.75} />

        </>

    )

}