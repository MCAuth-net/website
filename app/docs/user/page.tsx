"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import Footer from "@/components/footer/Footer";
import documents from "@/public/docs/map.json";
import { Account } from "@/lib/types";
import { getIfUser } from "@/lib/calls";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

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

                    <div className={"flex flex-col gap-4"}>

                        { documents.user.map((entry) => (
                            <div
                                className={"flex flex-col gap-2 items-center w-100 md:w-175"}
                                key={entry.path}
                            >

                                <div
                                    className={"flex flex-row items-center w-full h-10 p-3 bg-[#1a1a1a] hover:bg-[#1e1e1e] border border-[#ffffff22] rounded-xl shadow-md duration-200 cursor-pointer"}
                                    onClick={() => {

                                        router.push(`/docs/user/${entry.path}`);

                                    }}
                                >

                                    <p className={"font-semibold text-lg"}>{ entry.name }</p>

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
