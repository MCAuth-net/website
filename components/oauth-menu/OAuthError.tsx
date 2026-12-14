"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";

export default function OAuthError({ title }: { title: string }) {

    return (

        <>

                <div className={`absolute bottom-[50%] right-[50%] flex flex-col gap-2 items-center translate-[50%] w-110 h-50 p-6 bg-[#1a1a1a] border border-[#ffffff22] rounded-2xl shadow-md duration-300 transition-[height] overflow-hidden`}>

                    <div className={`absolute flex flex-col gap-2 items-center justify-center w-full pr-6 pl-6 opacity-100 duration-300 transition-opacity`}>

                        <div className={"flex flex-col gap-1 items-center"}>

                            <h1 className={"text-3xl font-semibold"}>{ title }</h1>

                        </div>

                        <GoogleIcon icon={"cancel"} className={"select-none scale-400 m-10"} />

                    </div>

                </div>

        </>

    )

}