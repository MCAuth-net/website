"use client"

import OAuthMenu from "@/components/oauth-menu/OAuthMenu";
import LoginForm from "@/app/account/auth/LoginForm";
import { useLayout } from "@/components/context/LayoutContext";
import "./page.css";
import Loading from "@/components/loading/Loading";

export default function Page() {

    const { user, setUser, loading, siteColor, setSiteColor } = useLayout();

    if (!user) {

        return (

            <>

                <div className={"relative flex flex-col gap-2 items-center justify-center w-full h-screen pb-30"}>

                    <LoginForm onSuccess={() => {}} onFail={() => {}} setExternalUser={setUser} />

                </div>

                <Loading seconds={1.4} />

            </>

        )

    }

    return (

         <>

             <div className={"relative flex flex-col gap-2 w-full h-screen"}>

                 <OAuthMenu user={user} siteColor={siteColor} />

             </div>

             <Loading seconds={0.4} />

         </>

     )

}