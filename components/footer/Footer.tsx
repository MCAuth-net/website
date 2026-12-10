export default function Footer() {

    return (

        <>

            <div className={"relative"}>

                <div className={"h-50 md:hidden"}></div>

                <div className={"absolute left-0 flex flex-col items-center h-fit md:h-70 w-full bg-[#2e2e2e] rounded-t-4xl"}>

                    <div className={"flex flex-col items-center w-full md:w-150 p-2"}>

                        <img src={"/assets/logo.png"} alt={"Logo"} className={"select-none w-100"} />

                        <div className={"flex flex-wrap md:flex-row gap-2 items-center justify-center w-75 md:w-full"}>

                            <a href={"https://dc.mcauth.net"} className={"minecraft text-lg !text-zinc-400 hover:!underline"} target={"_blank"}>Community</a>
                            <a href={"/docs"} className={"minecraft text-lg !text-zinc-400 hover:!underline"} target={"_blank"}>Documentation</a>
                            <a href={"/tos"} className={"minecraft text-lg !text-zinc-400 hover:!underline"} target={"_blank"}>Terms of Service</a>
                            <a href={"/privacy-policy"} className={"minecraft text-lg !text-zinc-400 hover:!underline"} target={"_blank"}>Privacy Policy</a>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}