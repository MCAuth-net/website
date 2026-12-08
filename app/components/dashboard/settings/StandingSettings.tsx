"use client"

import GoogleIcon from "@/app/components/icons/GoogleIcon";
import { Account } from "@/app/lib/types";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { getAccentColor } from "@/app/lib/settings";

export default function StandingSettings({ user, setUser, open, saving, setSaving, siteColor = getAccentColor(user) }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, open: boolean, saving: boolean, setSaving: Dispatch<SetStateAction<boolean>>, siteColor: string }) {

    const standing: number = 0;

    return (

        <>

            <div className={`absolute flex-col gap-2 p-4 w-full h-min m-2 bg-[#1a1a1a] rounded-md shadow-md ${open ? "opacity-100 flex" : "opacity-0 pointer-events-none hidden"} duration-200 transition-opacity`}>

                <div>

                    <h2 className={"text-2xl font-semibold"}>Account standing</h2>
                    <p className={"text-sm text-white/70"}>See your account settings, so you can act before being punished</p>

                </div>

                <div className={"flex flex-row md:flex-col items-center gap-2 min-h-50"}>

                    <div className={"flex flex-col md:flex-row items-center justify-center p-3"}>

                        <div className={`relative flex flex-col items-center justify-center w-25 h-25 bg-[#202020] border-5 border-[#${standing === 0 ? "f0c020" : "2e2e2e"}] rounded-full shadow-md`}>

                            <GoogleIcon icon={"star"} className={`select-none scale-200 text-[#${standing === 0 ? "f0c020" : "3e3e3e"}]`} />

                            <div className={"absolute left-30 md:left-[50%] md:translate-x-[-50%] md:-bottom-10"}>

                                <p className={"font-semibold text-2xl md:text-lg"}>Perfect</p>

                            </div>

                        </div>

                        <div className={"w-2 h-10 md:w-25 md:h-2 bg-[#2e2e2e] shadow-md"}>



                        </div>

                        <div className={`relative flex flex-col items-center justify-center w-25 h-25 bg-[#202020] border-5 border-[#${standing === 1 ? "3c8527" : "2e2e2e"}] rounded-full shadow-md`}>

                            <GoogleIcon icon={"thumb_up"} className={`select-none scale-200 text-[#${standing === 1 ? "3c8527" : "3e3e3e"}]`} />

                            <div className={"absolute left-30 md:left-[50%] md:translate-x-[-50%] md:-bottom-10"}>

                                <p className={"font-semibold text-2xl md:text-lg"}>Good</p>

                            </div>

                        </div>

                        <div className={"w-2 h-10 md:w-25 md:h-2 bg-[#2e2e2e] shadow-md"}>



                        </div>

                        <div className={`relative flex flex-col items-center justify-center w-25 h-25 bg-[#202020] border-5 border-[#${standing === 2 ? "f0c020" : "2e2e2e"}] rounded-full shadow-md`}>

                            <GoogleIcon icon={"error"} className={`select-none scale-200 text-[#${standing === 2 ? "f0c020" : "3e3e3e"}]`} />

                            <div className={"absolute left-30 md:left-[50%] md:translate-x-[-50%] md:-bottom-10"}>

                                <p className={"font-semibold text-2xl md:text-lg"}>Limited</p>

                            </div>

                        </div>

                        <div className={"w-2 h-10 md:w-25 md:h-2 bg-[#2e2e2e] shadow-md"}>



                        </div>

                        <div className={`relative flex flex-col items-center justify-center w-25 h-25 bg-[#202020] border-5 border-[#${standing === 3 ? "c83030" : "2e2e2e"}] rounded-full shadow-md`}>

                            <GoogleIcon icon={"do_not_disturb_on"} className={`select-none scale-200 text-[#${standing === 3 ? "c83030" : "3e3e3e"}]`} />

                            <div className={"absolute left-30 md:left-[50%] md:translate-x-[-50%] md:-bottom-10"}>

                                <p className={"font-semibold text-2xl md:text-lg"}>Restricted</p>

                            </div>

                        </div>

                        <div className={"w-2 h-10 md:w-25 md:h-2 bg-[#2e2e2e] shadow-md"}>



                        </div>

                        <div className={`relative flex flex-col items-center justify-center w-25 h-25 bg-[#202020] border-5 border-[#${standing === 4 ? "c83030" : "2e2e2e"}] rounded-full shadow-md`}>

                            <GoogleIcon icon={"cancel"} className={`select-none scale-200 text-[#${standing === 4 ? "c83030" : "3e3e3e"}]`} />

                            <div className={"absolute left-30 md:left-[50%] md:translate-x-[-50%] md:-bottom-10"}>

                                <p className={"font-semibold text-2xl md:text-lg"}>Suspended</p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}