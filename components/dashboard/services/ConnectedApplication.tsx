"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import ReportApplication from "@/components/dashboard/services/ReportApplication";
import toast from "react-hot-toast";
import {getInitials, getScopeDescription, prettyNumber} from "@/lib/settings";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { AuthorizedClient, deauthorizeClient } from "@/lib/calls";
import { useRouter } from "next/navigation";
import {useDashboard} from "@/components/context/DashboardContext";

export default function ConnectedApplication({ service, setServices }: { service: AuthorizedClient, setServices: Dispatch<SetStateAction<AuthorizedClient[]>> }) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [open, setOpen] = useState(false);
    const [reporting, setReporting] = useState(false);

    const authenticated = new Date(service.authorized_at * 1000).toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        timeZone: "UTC",
    });

    const creation = new Date(service.created).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });

    useEffect(() => {

        function handleClick(e: PointerEvent) {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setOpen(false);
            }

        }

        document.addEventListener("pointerdown", handleClick);

        return () => {
            document.removeEventListener("pointerdown", handleClick);
        };

    }, []);

    const handleDeauthorize = async () => {

        const deauthorizeRequest = await deauthorizeClient(service.id);

        if (!deauthorizeRequest.success) {

            toast.error(deauthorizeRequest.error || "Couldn't deauthorize.");

        } else {

            setServices(prev => prev.filter((s) => s.id !== service.id));
            toast.success("Deauthorized successfully!");

        }

    }

    const handleCopy = async (text: string) => {

        await navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard!");

    };

    return (

        <>

            <div className={"flex flex-col gap-2 w-full md:w-175 min-h-40 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md overflow-hidden"}>

                <div className={"relative flex flex-row gap-2 items-center bg-[#202020] border border-transparent border-b-[#ffffff22] p-2.5 pt-2 pb-2"}>

                    <div className={"relative flex flex-col items-center justify-center h-12 w-12 bg-[#262626] border border-[#ffffff22] rounded-full shadow-md overflow-hidden"}>

                        <img
                             src={`https://api.mcauth.net/v1/client/pfp?id=${service.id}`}
                             alt={""}
                             className={"absolute object-cover"}
                         />

                        <p className={"font-mono text-[20px] select-none"}>{ getInitials(service.name) }</p>

                    </div>

                    <div className={"flex flex-col mt-1 mb-1"}>

                        <p className={"font-semibold"}>{ service.name }</p>
                        <p className={"text-sm"}>Authorized on { authenticated }</p>

                    </div>

                    <div ref={dropdownRef}>

                        <div
                            className={"absolute top-2 right-2 flex flex-col items-center justify-center p-0.5 bg-[#2e2e2eaa] hover:bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md select-none duration-200 cursor-pointer"}
                            onClick={() => setOpen(!open)}
                        >

                            <GoogleIcon icon={"more_horiz"} className={"scale-75"} />

                        </div>

                        <div
                            className={`absolute right-10 top-1 flex flex-col gap-1 w-30 p-1 bg-[#1a1a1a] border border-[#ffffff22] rounded-lg shadow-md ${open ? "opacity-100" : "opacity-0 pointer-events-none"} duration-200`}
                        >

                            <div
                                className={"flex flex-row gap-1 p-2 pt-1 pb-1 hover:bg-[#2e2e2e] rounded-md cursor-pointer duration-200 select-none"}
                                onClick={async () => {

                                    await handleCopy(`${service.id}`);
                                    setOpen(false);

                                }}
                            >

                                <GoogleIcon icon={"content_copy"} />

                                <p className={"text-[16px]"}>Copy ID</p>

                            </div>

                            <div
                                className={"flex flex-row gap-1 p-2 pt-1 pb-1 hover:bg-[#2e2e2e] rounded-md cursor-pointer duration-200 select-none text-[#c83030]"}
                                onClick={() => {

                                    setReporting(true);
                                    setOpen(false);

                                }}
                            >

                                <GoogleIcon icon={"flag"} type={"filled"} />

                                <p className={"text-[16px]"}>Report</p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className={"flex flex-col gap-2 p-2 pt-1"}>

                    <p className={"font-semibold"}>This allows the developer of { service.name } to:</p>

                    <div className={"flex flex-col gap-2 pr-1 pl-1"}>

                        { service.scopes.map((scope, index) => (
                            <div
                                className={"flex flex-row gap-2 items-center"}
                                key={index}
                            >

                                <div
                                    className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                    <GoogleIcon icon={"check"} className={"select-none text-[#1e1e1e] scale-75"}/>

                                </div>

                                <p>{ getScopeDescription(scope) }</p>

                            </div>
                        ))}

                    </div>

                </div>

                <div className={"flex flex-col gap-1 p-2.5 pt-1 pb-1"}>

                    <div className={"flex flex-row gap-1 items-center text-white/70"}>

                        <GoogleIcon icon={"schedule"} className={"select-none"} type={"filled"} />

                        <p>Active since { creation }</p>

                    </div>

                    <div className={"flex flex-row gap-1 items-center text-white/70"}>

                        <GoogleIcon icon={"person"} className={"select-none"} type={"filled"} />

                        <p>Used by { prettyNumber(service.used_by) } people</p>

                    </div>

                </div>

                <div className={"relative flex flex-row gap-2 items-center justify-between bg-[#202020] border border-transparent border-t-[#ffffff22] p-2"}>

                    <div
                        className={`flex flex-row gap-2 items-center justify-center p-1 pl-2 pr-2 bg-[#2a2a2a] border border-[#ffffff22] rounded-md ${service.privacy_policy ? "text-white cursor-pointer hover:bg-[#363636]" : "text-white/70 cursor-not-allowed"} select-none duration-200`}
                        onClick={() => {

                            if (service.privacy_policy) router.push(service.privacy_policy);

                        }}
                    >

                        <GoogleIcon icon={"book_4"} className={"scale-90"} />

                        <p>Privacy Policy</p>

                    </div>

                    <div
                        className={`flex flex-row gap-1 items-center justify-center p-1 pl-2 pr-2 bg-[#c83030dd] hover:bg-[#c83030] border border-[#ffffff22] rounded-md select-none cursor-pointer duration-200`}
                        onClick={async () => {

                            await handleDeauthorize();

                        }}
                    >

                        <GoogleIcon icon={"logout"} className={"scale-90"} />

                        <p>Deauthorize</p>

                    </div>

                </div>

            </div>

            <ReportApplication open={reporting} setOpen={setReporting} service={service} />

        </>

    )

}