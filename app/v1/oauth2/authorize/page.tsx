import OAuthMenu from "@/components/oauth-menu/OAuthMenu";
import "./page.css";

export default function Page() {

    return (

        <>

            <div className={"relative flex flex-col gap-2 w-full h-screen"}>

                <OAuthMenu />

            </div>

        </>

    )

}