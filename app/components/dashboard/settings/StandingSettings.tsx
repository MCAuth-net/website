"use client"

import GoogleIcon from "@/app/components/icons/GoogleIcon";
import { Account } from "@/app/lib/types";
import { Dispatch, SetStateAction } from "react";
import { getAccentColor } from "@/app/lib/settings";

export default function StandingSettings({ user, setUser, open, saving, setSaving, siteColor = getAccentColor(user) }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, open: boolean, saving: boolean, setSaving: Dispatch<SetStateAction<boolean>>, siteColor: string }) {

    const standing: number = 1;

    return (

        <>

            <div className={`absolute flex-col gap-2 p-4 w-full h-min m-2 bg-[#1a1a1a] rounded-md shadow-md ${open ? "opacity-100 flex" : "opacity-0 pointer-events-none hidden"} duration-200 transition-opacity`}>

                <div>

                    <h2 className={"text-2xl font-semibold"}>Account standing</h2>
                    <p className={"text-sm text-white/70"}>See your account settings, so you can act before being punished</p>

                </div>

                <div className={"flex flex-col items-start md:items-center gap-2 min-h-50"}>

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

                    <div className={"relative"}>

                        { standing === 0 && <div className={`relative flex flex-col gap-2 mt-10 w-full md:w-250 min-h-50 md:min-h-30 p-3 pb-6 bg-[#f0c02044] border border-[#ffffff22] rounded-xl shadow-md`}>

                            <p className={"font-semibold"}>Your account is in perfect condition!</p>
                            <p>Only reputable people get this role, who meaningfully impacted the community! Thank you for helping improve MCAuth!</p>

                            <div className={"absolute bottom-1 right-2"}>

                                <p className={"text-sm font-semibold"}>Did we make a mistake? <a href={"https://dc.mcauth.net"} className={`text-blue-500 hover:underline`} target={"_blank"}>Contact us.</a></p>

                            </div>

                        </div> }

                        { standing === 1 && <div className={`relative flex flex-col gap-2 mt-10 w-full md:w-250 min-h-50 md:min-h-30 p-3 pb-6 bg-[#3c852744] border border-[#ffffff22] rounded-xl shadow-md`}>

                            <p className={"font-semibold"}>Your account is in good condition!</p>
                            <p>Your account hasn&#39;t been involved in any drama recently. This is the role that people get by default.</p>

                            <div className={"absolute bottom-1 right-2"}>

                                <p className={"text-sm font-semibold"}>Did we make a mistake? <a href={"https://dc.mcauth.net"} className={`text-blue-500 hover:underline`} target={"_blank"}>Contact us.</a></p>

                            </div>

                        </div> }

                        { standing === 2 && <div className={`relative flex flex-col gap-2 mt-10 w-full md:w-250 min-h-50 md:min-h-30 p-3 pb-6 bg-[#f0c02044] border border-[#ffffff22] rounded-xl shadow-md`}>

                            <p className={"font-semibold"}>Your account is limited!</p>
                            <p>Your account has been limited by staff! This limit will go away, but you are not allowed to create any services.</p>

                            <div className={"absolute bottom-1 right-2"}>

                                <p className={"text-sm font-semibold"}>Did we make a mistake? <a href={"https://dc.mcauth.net"} className={`text-blue-500 hover:underline`} target={"_blank"}>Contact us.</a></p>

                            </div>

                        </div> }

                        { standing === 3 && <div className={`relative flex flex-col gap-2 mt-10 w-full md:w-250 min-h-50 md:min-h-30 p-3 pb-6 bg-[#c8303044] border border-[#ffffff22] rounded-xl shadow-md`}>

                            <p className={"font-semibold"}>Your account is restricted!</p>
                            <p>You won&#39;t be able to create any services, or authenticate to any service while you are restricted.</p>

                            <div className={"absolute bottom-1 right-2"}>

                                <p className={"text-sm font-semibold"}>Did we make a mistake? <a href={"https://dc.mcauth.net"} className={`text-blue-500 hover:underline`} target={"_blank"}>Contact us.</a></p>

                            </div>

                        </div> }

                        { standing === 4 && <div className={`relative flex flex-col gap-2 mt-10 w-full md:w-250 min-h-50 md:min-h-30 p-3 pb-6 bg-[#c8303044] border border-[#ffffff22] rounded-xl shadow-md`}>

                            <p className={"font-semibold"}>Your account has been suspended.</p>
                            <p>Your account has been permanently suspended by staff. You won&#39;t be able to create services, or authenticate with services.</p>

                            <div className={"absolute bottom-1 right-2"}>

                                <p className={"text-sm font-semibold"}>Did we make a mistake? <a href={"https://dc.mcauth.net"} className={`text-blue-500 hover:underline`} target={"_blank"}>Contact us.</a></p>

                            </div>

                        </div> }

                    </div>

                </div>

            </div>

        </>

    )

}