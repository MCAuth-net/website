"use client";

import Topbar from "@/app/components/dashboard/topbar/Topbar";
import { usePathname } from "next/navigation";
import { Dispatch, SetStateAction } from "react";

const titles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/dashboard/settings": "Settings",
    "/dashboard/services": "Services",
};

export default function RouteTopbar({ open, setOpen }: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>> }) {

    const pathname = usePathname();

    return <Topbar text={titles[pathname] ?? "Dashboard"} open={open} setOpen={setOpen} />;

}