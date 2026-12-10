"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import Footer from "@/components/footer/Footer";
import documents from "@/public/docs/map.json";
import { Account } from "@/lib/types";
import { getIfUser } from "@/lib/calls";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {getAccentColor} from "@/lib/settings";
import GoogleIcon from "@/components/icons/GoogleIcon";

export default function Docs() {

    const router = useRouter();

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

    return (

        <>

            <div className={"mt-0 m-auto max-w-375 w-screen md:p-0 p-5"}>

                <NavBar />

                <div className={"flex flex-col gap-8 items-center h-screen mt-30"}>

                    <div className={"text-center"}>

                        <h1 className={"text-6xl font-semibold"}>User docs</h1>
                        <h3 className={"text-2xl"}>Select what you&#39;d like to read about</h3>

                    </div>

                    <div className={"grid md:grid-cols-2 gap-4"}>

                        { documents.filter((entry) => entry.space === "user").map((entry) => (
                            <div
                                className={"flex flex-col gap-2 items-center w-full"}
                                key={entry.path}
                            >

                                <div className={"relative flex flex-col gap-2 w-100 md:w-80 h-50 p-3 bg-[#1a1a1a] border border-[#ffffff22] rounded-xl shadow-md"}>

                                    <p className={"font-semibold text-xl"}>{ entry.name }</p>

                                    <p className={"text-white/70"}>{ entry.description }</p>

                                    <div
                                        className={`absolute bottom-3.5 flex flex-row gap-1 items-center w-fit p-2 pt-1 pb-1 bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] select-none rounded-md shadow-md duration-200 cursor-pointer`}
                                        onClick={() => {

                                            router.push(`/docs/${entry.path}`);

                                        }}
                                    >

                                        <p className={"text-lg"}>Read more</p>

                                        <GoogleIcon icon={"arrow_right_alt"} />

                                    </div>

                                </div>

                            </div>
                        )) }

                    </div>

                </div>

                <Footer />

            </div>

            <Loading seconds={0.4} />

        </>

    );

}
