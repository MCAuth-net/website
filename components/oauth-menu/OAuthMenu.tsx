"use client"

import { getAccentColor, getInitials } from "@/lib/settings";
import { useLayout } from "@/components/context/LayoutContext";
import GoogleIcon from "@/components/icons/GoogleIcon";

export default function OAuthMenu() {

    const { user, setUser, siteColor, setSiteColor } = useLayout();

    return (

        <>

                <div className={"absolute bottom-[50%] right-[50%] flex flex-col gap-2 items-center translate-[50%] w-110 h-165 p-6 bg-[#1a1a1a] border border-[#ffffff22] rounded-2xl shadow-md"}>

                    <div className={"flex flex-row gap-2 items-center p-2 m-2 text-center select-none"}>

                        <div className={"relative flex flex-col items-center justify-center text-4xl font-mono w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md"}>

                            <p>{ getInitials("Sample Service") }</p>

                        </div>

                        <div className={"flex flex-row gap-1 items-center justify-center font-bold text-white/30 w-10 select-none"}>

                            <p>.</p>
                            <p>.</p>
                            <p>.</p>

                        </div>

                        <div className={"relative w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md overflow-hidden select-none"}>

                            <div className={"relative flex flex-col items-center justify-center text-4xl font-mono w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md"}>

                                <img
                                    src={user.pfp ? "https://api.mcauth.net/v1/profile/pfp" : "https://nmsr.jgj52.dev/face/Polokalap?w=72"}
                                    alt={`${ user.display_name }'s pfp`}
                                    className={user.pfp ? "" : "w-16 h-16"}
                                />

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 items-center"}>

                        <p className={"text-xl font-semibold"}>Sample Service</p>

                        <div className={`font-semibold text-sm uppercase pr-1 pl-1 bg-[#${getAccentColor(user)}] rounded-md shadow-md select-none`}>

                            <p>App</p>

                        </div>

                    </div>

                    <div className={"flex flex-col gap-1 items-center select-none"}>

                        <p className={"text-white/70 text-[16px]"}>wants to verify your Minecraft account</p>

                        <div className={"flex flex-row gap-2"}>

                            <p className={"text-white/50 text-sm"}>Signed in as <span className={"text-white/90"}>{ user.name }</span></p>

                            <a href={"/auth"} className={`text-sm text-[#${siteColor}] hover:underline`}>Not you?</a>

                        </div>

                    </div>

                    <div className={"flex flex-col gap-3 w-full p-4 pr-6 pl-6 pt-6 bg-[#2e2e2e] border border-[#ffffff22] rounded-xl"}>

                        <p className={"text-sm font-medium"}>This will allow the developer of Sample Service to:</p>

                        <div className={"flex flex-col gap-3"}>

                            <div className={"flex flex-row gap-2 items-center"}>

                                <div className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                    <GoogleIcon icon={"check"} className={"select-none text-[#1e1e1e] scale-75"} />

                                </div>

                                <p>Access your Minecraft username</p>

                            </div>

                            <div className={"flex flex-row gap-2 items-center"}>

                                <div className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                    <GoogleIcon icon={"check"} className={"select-none text-[#1e1e1e] scale-75"} />

                                </div>

                                <p>Access your email address</p>

                            </div>

                            <div className={"flex flex-row gap-2 items-center opacity-50"}>

                                <div className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                    <GoogleIcon icon={"close"} className={"select-none text-[#1e1e1e] scale-75"} />

                                </div>

                                <p>Read you a bedtime story</p>

                            </div>

                        </div>

                        <hr className={"border-[#ffffff22]"} />

                        <div className={"flex flex-col gap-1 mt-3"}>

                            <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                <GoogleIcon icon={"lock"} className={"select-none scale-75"} type={"filled"} />

                                <p className={"text-[12px] leading-4"}>The developer of Sample Service&#39;s privacy policy and terms of service apply to this application. MCAuth&#39;s <a className={`text-[#${siteColor}] hover:underline`} href={"/docs/terms-of-service"}>Privacy Policy</a> applies to data it receives.</p>

                            </div>

                            <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                <GoogleIcon icon={"schedule"} className={"select-none scale-75"} type={"filled"} />

                                <p className={"text-[12px] leading-4"}>Active since Dec 12, 2026</p>

                            </div>

                            <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                <GoogleIcon icon={"person"} className={"select-none scale-75"} type={"filled"} />

                                <p className={"text-[12px] leading-4"}>Used by 0 people</p>

                            </div>

                            <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                <GoogleIcon icon={"shield"} className={"select-none scale-75"} type={"filled"} />

                                <p className={"text-[12px] leading-4"}>This service <span className={"font-bold"}>cannot</span> access your Minecraft account.</p>

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-3"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                        >

                            <p className={"text-lg select-none"}>Cancel</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                        >

                            <p className={"text-lg font-semibold select-none"}>Authorize</p>

                        </div>

                    </div>

                </div>

        </>

    )

}