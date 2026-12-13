"use client"

import OAuthMenu from "@/components/oauth-menu/OAuthMenu";
import LoginForm from "@/app/account/auth/LoginForm";
import { useLayout } from "@/components/context/LayoutContext";
import "./page.css";

export default function Page() {

    const { user, setUser, loading, siteColor, setSiteColor } = useLayout();

    if (!user) {

        return (

            <>

                <div className={"relative flex flex-col gap-2 w-full h-screen"}>

                    <div className={"absolute bottom-[50%] right-[50%] translate-[50%] flex flex-col items-center justify-center mb-20"}>

                        <LoginForm onSuccess={() => {}} onFail={() => {}} setExternalUser={setUser} />

                    </div>

                </div>

            </>

        )

    }

    return (

         <>

             <div className={"relative flex flex-col gap-2 w-full h-screen"}>

                 <OAuthMenu user={user} siteColor={siteColor} />

             </div>

         </>

     )

}