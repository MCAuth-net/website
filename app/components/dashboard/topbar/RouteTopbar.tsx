"use client";

import Topbar from "@/app/components/dashboard/topbar/Topbar";
import { Dispatch, SetStateAction } from "react";

export default function RouteTopbar({ open, setOpen, topBar }: { open: boolean; setOpen: Dispatch<SetStateAction<boolean>>, topBar: string }) {

    return <Topbar text={topBar ?? "Dashboard"} open={open} setOpen={setOpen} />;

}