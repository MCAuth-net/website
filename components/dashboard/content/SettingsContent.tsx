"use client"

import GeneralSettings from "../settings/GeneralSettings";
import AppearanceSettings from "@/components/dashboard/settings/AppearanceSettings";
import SettingsNavigation from "@/components/dashboard/settings/SettingsNavigation";
import StandingSettings from "@/components/dashboard/settings/StandingSettings";
import MFASettings from "@/components/dashboard/settings/MFASettings";
import SessionsSettings from "@/components/dashboard/settings/SessionsSettings";
import {useEffect, useState} from "react";
import { useDashboard } from "@/components/context/DashboardContext";

export default function SettingsContent() {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    const [id, setId] = useState(0);
    const [saving, setSaving] = useState(false);

    useEffect(() => {

        setTopBar("Settings");

        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (window.location.hash === "#general") setId(0);
        if (window.location.hash === "#appearance") setId(1);
        if (window.location.hash === "#standing") setId(2);
        if (window.location.hash === "#2fa") setId(3);
        if (window.location.hash === "#sessions") setId(4);

    }, [setTopBar]);

    if (!user) return null;

    return (

        <>

            <div className={"flex flex-col gap-2 h-screen md:h-full"}>

                <div className={"lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                    <h1 className={"lg:text-5xl text-4xl font-semibold"}>Account <span className={`text-[#${siteColor}]`}>settings</span></h1>
                    <p className={"text-white/70"}>Manage your account, and appearance settings</p>

                </div>

                { /* process.env.NEXT_PUBLIC_PRODUCTION === "true" && <div className={"fixed top-13 flex flex-col items-center justify-center backdrop-blur-[2px] w-full h-full z-10"}>

                    <div className={"flex flex-col items-center"}>

                        <GoogleIcon icon={"lock"} className={"text-white/70 select-none scale-400"} />
                        <p className={"mt-10 text-white/70 text-xl"}>This page is under development!</p>
                        <p className={"text-white/70 text-xl"}>Come back soon.</p>

                    </div>

                </div> */ }

                <div className={"relative flex md:flex-row flex-col gap-1 m-8 mt-5"}>

                    <div className={"flex flex-col gap-3 p-2 pt-1 pb-1 rounded-md"}>

                        <div className={"flex flex-col gap-1 md:w-50 bg-[#1a1a1a] p-2 rounded-md shadow-md"}>

                            <p className={"text-sm font-semibold select-none"}>Account</p>

                            <SettingsNavigation user={user} icon={"person"} id={id} setId={setId} text={"General"} this_element={0} saving={saving} siteColor={siteColor} />

                            <SettingsNavigation user={user} icon={"palette"} id={id} setId={setId} text={"Appearance"} this_element={1} saving={saving} siteColor={siteColor} />

                            <SettingsNavigation user={user} icon={"check_circle"} id={id} setId={setId} text={"Standing"} this_element={2} saving={saving} siteColor={siteColor} />

                        </div>

                        <div className={"flex flex-col gap-1 md:w-50 bg-[#1a1a1a] p-2 rounded-md shadow-md"}>

                            <p className={"text-sm font-semibold select-none"}>Security</p>

                            <SettingsNavigation user={user} icon={"security_key"} id={id} setId={setId} text={"2FA"} this_element={3} saving={saving} siteColor={siteColor} />

                            <SettingsNavigation user={user} icon={"logout"} id={id} setId={setId} text={"Sessions"} this_element={4} saving={saving} siteColor={siteColor} />

                        </div>

                    </div>

                    <div className={"relative flex flex-col md:w-full mr-4"}>

                        <GeneralSettings user={user} setUser={setUser} open={id === 0} saving={saving} setSaving={setSaving} siteColor={siteColor} />
                        <AppearanceSettings user={user} setUser={setUser} open={id === 1} saving={saving} setSaving={setSaving} siteColor={siteColor} setSiteColor={setSiteColor} />
                        <StandingSettings user={user} setUser={setUser} open={id === 2} saving={saving} setSaving={setSaving} siteColor={siteColor} />
                        <MFASettings user={user} setUser={setUser} open={id === 3} saving={saving} setSaving={setSaving} siteColor={siteColor} />
                        <SessionsSettings user={user} setUser={setUser} open={id === 4} saving={saving} setSaving={setSaving} siteColor={siteColor} />

                    </div>

                </div>

            </div>

        </>

    )

}