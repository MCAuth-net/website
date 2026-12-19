"use client"

import ConnectedApplication from "@/components/dashboard/services/ConnectedApplication";
import { useEffect, useRef, useState } from "react";
import { useDashboard } from "@/components/context/DashboardContext";
import { AuthorizedClient, listAuthorizedClients } from "@/lib/calls";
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

                <div className={"flex flex-col gap-10 items-center"}>

                    {services.map((service) => (

                        <ConnectedApplication
                            service={service}
                            setServices={setServices}
                            key={service.id}
                        />

                    ))}

                </div>

            </div>

        </>

    )

}