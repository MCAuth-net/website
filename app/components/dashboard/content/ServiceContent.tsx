"use client"

import { useEffect, useState } from "react";
import { Account, Service } from "@/app/lib/types";
import { getService, requireUser } from "@/app/lib/calls";
import { useRouter } from "next/navigation";

export default function ServiceContent({ id }: { id: number }) {

    const router = useRouter();

    const [service, setService] = useState<Service | null>(null);

    useEffect(() => {

        (async () => {

            const freshService = await getService(Number(id));

            if (!freshService) router.replace("/dashboard/services");

            setService(freshService);

        })();

    }, [])

    if (!service) return null;

    return (

        <>



        </>

    )

}