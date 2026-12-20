"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import NewServiceMenu from "@/components/dashboard/services/NewServiceMenu";
import { getAccentColor, getInitials } from "@/lib/settings";
import { useEffect, useState } from "react";
import { useDashboard } from "@/components/context/DashboardContext";
import { Service } from "@/lib/types";
import { listClients } from "@/lib/calls";
import { useRouter } from "next/navigation";

export default function ServicesContent() {

    const router = useRouter();
    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    const [newServiceOpen, setNewServiceOpen] = useState(false);
    const [page, setPage] = useState(0);
    const [services, setServices] = useState<Service[]>();

    useEffect(() => {

        setTopBar("Services");

    }, [setTopBar]);

    useEffect(() => {

        (
            async () => {

                const freshServices = await listClients();

                if ("success" in freshServices) return;

                setServices(freshServices);

            }
        )();

    }, []);

    return (

        <>

            { /* process.env.NEXT_PUBLIC_PRODUCTION === "true" && <div className={"fixed top-13 flex flex-col items-center justify-center backdrop-blur-[2px] w-full h-full z-10"}>

                <div className={"flex flex-col items-center"}>

                    <GoogleIcon icon={"lock"} className={"text-white/70 select-none scale-400"} />
                    <p className={"mt-10 text-white/70 text-xl"}>This page is under development!</p>
                    <p className={"text-white/70 text-xl"}>Come back soon.</p>

                </div>

            </div> */ }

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

                <div className={"flex flex-wrap items-start justify-center md:justify-start gap-3 mt-10 p-1 w-full"}>

                    {

                        services && services.map((service, index) => (

                            <div
                                className={`relative group flex flex-row justify-between w-40 h-47.5 cursor-pointer hover:bg-[#262626] duration-200 rounded-xl bg-[#1a1a1a] border border-[#ffffff22] overflow-hidden`}
                                onClick={() => {

                                    router.push(`/dashboard/services/${service.id}`);

                                }}
                                key={service.id}
                            >

                                <div className={"absolute top-3.5 right-[50%] translate-x-[50%] flex flex-col items-center justify-center w-32 h-32 bg-[#2e2e2e] border border-[#ffffff22] rounded-xl overflow-hidden"}>

                                    <ServiceAvatar service={service} />

                                </div>

                                <div className={`absolute right-0 flex flex-col h-full w-full pointer-events-none`}>

                                    <div className={`absolute right-0 bottom-0 mb-2.5 w-full text-center pointer-events-auto pr-2 pl-2`}>

                                        <h2 className={"text-lg text-ellipsis overflow-hidden text-nowrap"}>{ service.name }</h2>

                                    </div>

                                </div>

                            </div>

                        ))

                    }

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

function ServiceAvatar({ service }: { service: Service }) {

    const [failedId, setFailedId] = useState<number | null>(null);

    if (failedId === service.id) {

        return (

            <p className="font-mono text-4xl select-none">
                {getInitials(service.name)}
            </p>

        );

    }

    return (

        <img
            src={`https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(service.id)}`}
            alt={`${service.name} avatar`}
            onError={() => setFailedId(service.id)}
        />

    );

}