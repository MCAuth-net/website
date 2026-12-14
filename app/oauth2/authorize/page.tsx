import OAuthContent from "@/app/oauth2/authorize/OAuthContent";
import Loading from "@/components/loading/Loading";

export default function Page() {

    return (

        <>

            <div className={"relative flex flex-col gap-2 items-center justify-center w-full h-screen pb-30"}>

                <OAuthContent />

            </div>

            <Loading seconds={1.4} />

        </>

    )

}