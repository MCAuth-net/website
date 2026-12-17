"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import NewServiceMenu from "@/components/dashboard/services/NewServiceMenu";
import { getAccentColor, getInitials } from "@/lib/settings";
import { useEffect, useState } from "react";
import { useDashboard } from "@/components/context/DashboardContext";
import { Service } from "@/lib/types";
import {AuthorizedClient, listAuthorizedClients, listClients} from "@/lib/calls";
import { useRouter } from "next/navigation";

export default function AppsContent() {

    const router = useRouter();
    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    const [services, setServices] = useState<AuthorizedClient[]>([]);

    useEffect(() => {

        setTopBar("Applications");

    }, [setTopBar]);

    useEffect(() => {

        (
            async () => {

                const freshServices = await listAuthorizedClients();

                if ("success" in freshServices) return;

                setServices(freshServices);

            }
        )();

    }, []);

    return (

        <>

            <div className={"relative lg:p-8 p-4 pr-5 pl-5 mt-6"}>



                <div className={"flex flex-col gap-3 items-center"}>

                    <div className={"flex flex-col gap-2 w-full md:w-175 min-h-40 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md overflow-hidden"}>

                        <div className={"relative flex flex-row gap-2 items-center bg-[#202020] border border-transparent border-b-[#ffffff22] p-2.5 pt-2 pb-2"}>

                            <div className={"relative flex flex-col items-center justify-center h-12 w-12 bg-[#262626] border border-[#ffffff22] rounded-full shadow-md overflow-hidden"}>

                                { /* <img
                                    src={`https://api.mcauth.net/v1/client/pfp?id=${"10"}`}
                                    alt={""}
                                    className={"absolute object-cover"}
                                /> */ }

                                <p className={"font-mono text-[20px]"}>{ getInitials("Sample Service") }</p>

                            </div>

                            <div className={"flex flex-col mt-1 mb-1"}>

                                <p className={"font-semibold"}>Sample Service</p>
                                <p className={"text-sm"}>Authorized on 12/17/2026</p>

                            </div>

                            <div className={"absolute top-2 right-2 flex flex-col items-center justify-center p-0.5 bg-[#2e2e2eaa] hover:bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md select-none cursor-pointer duration-200"}>

                                <GoogleIcon icon={"more_horiz"} className={"scale-75"} />

                            </div>

                        </div>

                        <div className={"flex flex-col gap-2 p-2 pt-1"}>

                            <p className={"font-semibold"}>This allows the developer of Sample Service to:</p>

                            <div className={"flex flex-col gap-2 pr-1 pl-1"}>

                                <div className={"flex flex-row gap-2 items-center"}>

                                    <div
                                        className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                        <GoogleIcon icon={"check"} className={"select-none text-[#1e1e1e] scale-75"}/>

                                    </div>

                                    <p>Access your Email address</p>

                                </div>

                            </div>

                        </div>

                        <div className={"relative flex flex-row gap-2 items-center justify-between bg-[#202020] border border-transparent border-t-[#ffffff22] p-2"}>

                            <div className={`flex flex-row gap-2 items-center justify-center p-1 pl-2 pr-2 bg-[#2a2a2a] hover:bg-[#363636] border border-[#ffffff22] rounded-md select-none cursor-pointer duration-200`}>

                                <GoogleIcon icon={"book_4"} className={"scale-90"} />

                                <p>Privacy Policy</p>

                            </div>

                            <div className={`flex flex-row gap-1 items-center justify-center p-1 pl-2 pr-2 bg-[#c83030dd] hover:bg-[#c83030] border border-[#ffffff22] rounded-md select-none cursor-pointer duration-200`}>

                                <GoogleIcon icon={"logout"} className={"scale-90"} />

                                <p>Deauthorize</p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}