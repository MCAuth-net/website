"use client"

import { Account } from "@/app/lib/types";
import GoogleIcon from "@/app/components/icons/GoogleIcon";
import { getAccentColor } from "@/app/lib/settings";
import { useEffect, useState } from "react";
import { Dispatch, SetStateAction } from "react";
import NewServiceMenu from "@/app/components/dashboard/services/NewServiceMenu";
import {useDashboard} from "@/app/components/context/DashboardContext";

export default function ServicesContent() {


    const { user, setUser, siteColor, setSiteColor } = useDashboard();

    const [minimalIcons, setMinimalIcons] = useState(false);
    const [hydrated, setHydrated] = useState(false);
    const [newServiceOpen, setNewServiceOpen] = useState(false);
    const [page, setPage] = useState(0);

    useEffect(() => {

        setMinimalIcons(localStorage.getItem("minimal_icons") === "true");
        setHydrated(true);

    }, []);

    useEffect(() => {

        if (!hydrated) return;

        if (window.matchMedia("(min-width: 1024px)").matches) {

            localStorage.setItem("minimal_icons", String(minimalIcons));

        }

    }, [minimalIcons, hydrated]);

    return (

        <>

            { process.env.NEXT_PUBLIC_PRODUCTION === "true" && <div className={"fixed top-13 flex flex-col items-center justify-center backdrop-blur-[2px] w-full h-full z-10"}>

                <div className={"flex flex-col items-center"}>

                    <GoogleIcon icon={"lock"} className={"text-white/70 select-none scale-400"} />
                    <p className={"mt-10 text-white/70 text-xl"}>This page is under development!</p>
                    <p className={"text-white/70 text-xl"}>Come back soon.</p>

                </div>

            </div> }

            <div className={"relative lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <div className={`absolute top-1 right-9 flex flex-row justify-center items-center`}>

                    <div
                        className={`bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] p-3 pt-2 pb-2 !text-white rounded-md duration-200 cursor-pointer`}
                        onClick={() => {

                            setNewServiceOpen(true);

                        }}
                    >

                        <p className={"select-none"}>Create Service</p>

                    </div>

                </div>

                <div className={`absolute top-1 left-9 flex flex-row justify-center items-center`}>

                    <div className={`relative flex flex-row gap-1 p-1 pt-1 pb-1 bg-[#1e1e1edd] !text-white rounded-sm shadow-md duration-200`}>

                        <div
                            className={`flex flex-row gap-1 justify-between items-center ${minimalIcons ? "" : "bg-[#2e2e2eaa]"} hover:bg-[#2e2e2e] p-2 pt-1 pb-1 rounded-sm cursor-pointer duration-200`}
                            onClick={() => {

                                setMinimalIcons(false);

                            }}
                        >

                            <GoogleIcon icon={"apps"} className={"select-none"} />

                            <p className={"select-none"}>Large</p>

                        </div>

                        <div
                            className={`flex flex-row gap-1 justify-between items-center ${minimalIcons ? "bg-[#2e2e2eaa]" : ""} hover:bg-[#2e2e2e] p-2 pt-1 pb-1 rounded-sm cursor-pointer duration-200`}
                            onClick={() => {

                                setMinimalIcons(true);

                            }}
                        >

                            <GoogleIcon icon={"apps"} className={"select-none"} />

                            <p className={"select-none"}>Small</p>

                        </div>

                    </div>

                </div>

                <div className={"flex flex-wrap items-start gap-3 mt-10 p-1 w-full"}>

                    <div className={`relative group flex flex-row justify-between ${minimalIcons ? "w-40 h-47.5 cursor-pointer hover:bg-[#262626] duration-200" : "h-70 w-100"} rounded-xl bg-[#1a1a1a] border border-[#ffffff22] overflow-hidden`}>

                        <div
                            className={`bg-cover bg-center ${minimalIcons ? "absolute top-3.5 right-[50%] translate-x-[50%] w-33 h-33 bg-[#1a1a1a] rounded-xl shadow-xl border border-[#ffffff22]" : "w-full h-full bg-black/60 group-hover:bg-black/30 duration-500 transition-[background-color] bg-blend-overlay cursor-pointer"}`}
                            style={{ backgroundImage: "url('/konata.png')", backgroundSize: `${minimalIcons ? "200px" : "100%"}`, backgroundRepeat: "no-repeat" }}
                        />

                        <div className={`absolute right-0 flex flex-col h-full ${minimalIcons ? "w-full" : "w-60 bg-[linear-gradient(to_left,#1e1e1e,#1e1e1eaa,#00000000)]"} pointer-events-none`}>

                            <div className={`absolute right-0 bottom-0 ${minimalIcons ? "mb-2.5 w-full text-center" : "h-45 w-40"} pointer-events-auto`}>

                                <h2 className={`${minimalIcons ? "" : "font-semibold text-xl"}`}>Service Name</h2>
                                <p className={`text-sm text-white/70  ${minimalIcons ? "hidden" : ""}`}>This service has no description.</p>

                                <a
                                    className={`absolute ${minimalIcons ? "hidden" : ""} bottom-4 left-0 bg-[#${getAccentColor(user)}aa] hover:bg-[#${getAccentColor(user)}dd] rounded-md shadow-md p-2 backdrop-blur-xs duration-200 select-none`}
                                    href={""}
                                >
                                    <p>Open service</p>
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <NewServiceMenu
                user={user}
                setUser={setUser}
                page={page}
                setPage={setPage}
                newServiceOpen={newServiceOpen}
                setNewServiceOpen={setNewServiceOpen}
            />

        </>

    )

}