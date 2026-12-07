"use client"

import OnBoarding from "@/app/components/dashboard/onboarding/OnBoarding";
import { Account } from "@/app/lib/types";
import { useDashboard } from "@/app/components/context/DashboardContext";
import { Dispatch, SetStateAction, Suspense, useEffect, useState } from "react";
import GoogleIcon from "@/app/components/icons/GoogleIcon";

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

    const score =
        (user.email ? 3.3 : 0) +
        (user.password ? 3.3 : 0) +
        (user["2fa"] ? 3.4 : 0);

    const borderColor = score < 4 ? "c83030" : score < 7 ? "f0c020" : "3c8527";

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

                <div className={"mt-8"}>

                    <p className={"font-semibold text-xl"}>Your <span className={`text-[#${siteColor}]`}>statistics</span></p>

                </div>

                <div className={"flex flex-col lg:flex-row gap-4 md:gap-10 justify-between mt-4"}>

                    <div className={"flex flex-row gap-4 items-center justify-start w-full h-30 bg-[#1e1e1e] rounded-md shadow-md p-6"}>

                        <div className={"flex flex-col items-center justify-center w-20 h-20 bg-[#202020] border-2 border-[#ffffff22] rounded-xl shadow-md"}>

                            <GoogleIcon icon={"database"} className={"select-none text-[#ffffff66] scale-200"} />

                        </div>

                        <div className={"flex flex-col gap-1"}>

                            <h1 className={"font-semibold text-2xl"}>Services</h1>
                            <p>You&#39;ve made 0 services</p>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-4 items-center justify-start w-full h-30 bg-[#1e1e1e] rounded-md shadow-md p-6"}>

                        <div className={"flex flex-col items-center justify-center w-20 h-20 bg-[#202020] border-2 border-[#ffffff22] rounded-xl shadow-md"}>

                            <GoogleIcon icon={"person"} className={"select-none text-[#ffffff66] scale-200"} />

                        </div>

                        <div className={"flex flex-col gap-1"}>

                            <h1 className={"font-semibold text-2xl"}>Authentications</h1>
                            <p>You&#39;ve authenticated 0 users</p>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-4 items-center justify-start w-full h-30 bg-[#1e1e1e] rounded-md shadow-md p-6"}>

                        <div className={"flex flex-col items-center justify-center w-20 h-20 bg-[#202020] border-2 border-[#ffffff22] rounded-xl shadow-md"}>

                            <GoogleIcon icon={"link_2"} className={"select-none text-[#ffffff66] scale-200"} />

                        </div>

                        <div className={"flex flex-col gap-1"}>

                            <h1 className={"font-semibold text-2xl"}>Applications</h1>
                            <p>You&#39;ve logged into 0 apps</p>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-4 items-center justify-start w-full h-30 bg-[#1e1e1e] rounded-md shadow-md p-6"}>

                        <div
                            className={`flex flex-col items-center justify-center w-22 h-22 bg-[#202020] border-5 rounded-full shadow-md`}
                            style={{ borderColor: `#${borderColor}` }}
                        >

                            <p className={"font-bold text-2xl"}>{ score }/10</p>

                        </div>

                        <div className={"flex flex-col gap-1"}>

                            <h1 className={"font-semibold text-2xl"}>Account</h1>

                            <div className={"flex flex-col gap-0"}>

                                <p>{ score < 7 ? "Your account is not complete!" : "Your account is in good shape!" }</p>
                                { score < 7 && <p>Fix it with <a className={`text-[#${borderColor}] hover:underline`} href={"/dashvoard/settings#instructions"}>these instructions</a>.</p> }

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <Suspense fallback={null}>

                <OnboardingGate user={user} setUser={setUser} siteColor={siteColor} setSiteColor={setSiteColor} />

            </Suspense>

        </>

    )

}