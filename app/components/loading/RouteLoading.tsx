"use client";

import Loading from "@/app/components/loading/Loading";
import { usePathname } from "next/navigation";

export default function RouteLoading({ seconds = 0.4 }: { seconds?: number }) {

    const pathname = usePathname();

    return <Loading key={pathname} seconds={seconds} />;

}