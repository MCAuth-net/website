"use client"

import OAuthMenu from "@/components/oauth-menu/OAuthMenu";
import { useLayout } from "@/components/context/LayoutContext";
import "./page.css";

export default function Page() {

    const { user, setUser, loading, siteColor, setSiteColor } = useLayout();

    if (!user) {

        return null; // TODO: Make this show a login option

    }

    return (

        <>

            <div className={"relative flex flex-col gap-2 w-full h-screen"}>

                <OAuthMenu user={user} siteColor={siteColor} />

            </div>

        </>

    )

}