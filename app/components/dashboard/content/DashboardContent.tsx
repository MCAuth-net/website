"use client"

import OnBoarding from "@/app/components/dashboard/onboarding/OnBoarding";
import { Account } from "@/app/lib/types";
import { useDashboard } from "@/app/components/context/DashboardContext";
import { Dispatch, SetStateAction, Suspense, useEffect, useState } from "react";

function OnboardingGate({ user, setUser, siteColor, setSiteColor }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, siteColor: string, setSiteColor: Dispatch<SetStateAction<string>> }) {

    const [show, setShow] = useState(false);

    useEffect(() => {

        const done = localStorage.getItem(`onboarding_done_${user.id}`) === "true";
        const pending = localStorage.getItem(`onboarding_${user.id}`);

        if (!done && pending) {

            // eslint-disable-next-line react-hooks/set-state-in-effect
            setShow(true);
            localStorage.removeItem(`onboarding_${user.id}`);

        }

    }, [user.id]);

    if (!show) return null;

    return <OnBoarding user={user} setUser={setUser} siteColor={siteColor} setSiteColor={setSiteColor} />;

}

export default function DashboardContent() {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    useEffect(() => {

        setTopBar("Dashboard");

    }, [setTopBar]);

    return (

        <>

            <div className={"lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <div className={"flex flex-col gap-4 w-full lg:h-50 h-50 rounded-sm shadow-md lg:p-8 p-3 pr-5 pl-5 bg-[#1e1e1e]"}>

                    <h1 className={"lg:text-5xl text-4xl font-semibold"}>Hi, <span className={`text-[#${siteColor}]`}>{ user.display_name || user.name }</span></h1>
                    <p className={"text-white/70"}>Welcome to MCAuth! Click the buttons bellow to navigate around your dashboard!</p>

                    <div className={"flex flex-row gap-2"}>

                        <a
                            href={"/dashboard/services"}
                            className={`bg-[#${siteColor}dd] hover:bg-[#${siteColor}] pr-3 pl-3 pt-1 pb-1 !text-white rounded-md duration-200 w-37`}
                        >
                            Manage services
                        </a>

                        <a
                            href={"/docs"}
                            className={"button-secondary w-32"}
                        >
                            Read the docs
                        </a>

                    </div>

                </div>

            </div>

            <Suspense fallback={null}>

                <OnboardingGate user={user} setUser={setUser} siteColor={siteColor} setSiteColor={setSiteColor} />

            </Suspense>

        </>

    )

}