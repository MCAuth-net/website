export default function Footer() {

    return (

        <footer className={"flex flex-col items-center w-full bg-[#2e2e2e] rounded-t-4xl"}>

            <div className={"flex flex-col items-center w-full md:w-150 p-2"}>

                <img src={"/assets/logo.png"} alt={"Logo"} className={"select-none w-100"} />

                <div className={"flex flex-wrap md:flex-row gap-2 items-center justify-center w-75 md:w-full"}>

                    <a href={"https://dc.mcauth.net"} className={"minecraft text-lg !text-zinc-400 hover:!underline"} target={"_blank"} rel={"noopener noreferrer"}>Community</a>
                    <a href={"/docs"} className={"minecraft text-lg !text-zinc-400 hover:!underline"}>Documentation</a>
                    <a href={"/tos"} className={"minecraft text-lg !text-zinc-400 hover:!underline"}>Terms of Service</a>
                    <a href={"/privacy-policy"} className={"minecraft text-lg !text-zinc-400 hover:!underline"}>Privacy Policy</a>

                </div>

            </div>

        </footer>

    )

}