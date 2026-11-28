"use client"

import GoogleIcon from "@/app/components/icons/GoogleIcon";
import { useState } from "react";
import ToMarkdown from "@/app/components/markdown/Markdown";

export default function FAQElement({ question, answer }: { question: string, answer: string }) {

    const [open, setOpen] = useState(false);

    return (

        <div className="flex flex-col w-full md:w-150">

            <div
                className={`flex flex-row items-center justify-between bg-[#101010] border border-[#ffffff22] px-5 h-20 cursor-pointer z-10 relative duration-200 rounded-2xl`}
                onClick={() => setOpen(!open)}
            >

                <h1 className={"text-2xl font-semibold select-none"}>{question}</h1>

                <GoogleIcon
                    icon={"arrow_downward"}
                    className={`select-none duration-200 ${!open && "rotate-90"}`}
                />

            </div>

            <div
                className={`relative grid duration-300 transition-[grid-template-rows,bottom] ${open ? "grid-rows-[1fr] bottom-3" : "grid-rows-[0fr] bottom-10"}`}
            >

                <div className={"overflow-hidden"}>

                    <div className={"bg-[#101010] border border-t-0 border-[#ffffff22] rounded-b-2xl px-5 py-4 pt-6"}>

                        <div className={"text-md w-full break-words"}><ToMarkdown text={answer} /></div>

                    </div>

                </div>

            </div>

        </div>

    );

}