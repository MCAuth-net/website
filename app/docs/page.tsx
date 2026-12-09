"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import Footer from "@/components/footer/Footer";
import GoogleIcon from "@/components/icons/GoogleIcon";
import { getAccentColor } from "@/lib/settings";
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

                <div className={"flex flex-col gap-8 h-screen mt-30"}>

                    <div className={"text-center"}>

                        <h1 className={"text-6xl font-semibold"}>Docs</h1>
                        <h3 className={"text-2xl"}>Full documentation on MCAuth</h3>

                    </div>

                    <div className={"grid grid-cols-1 md:grid-cols-2 gap-4 self-center w-100 md:w-175"}>

                        <div className={"flex flex-col gap-2 p-4 w-full bg-[#1e1e1e] border border-[#ffffff22] rounded-2xl shadow-md"}>

                            <h1 className={"font-bold text-2xl"}>User docs</h1>
                            <p className={"text-white/70"}>A guide for our users to use our platform, and set up their account.</p>

                            <div
                                className={`flex flex-row gap-1 items-center w-fit p-2 pt-1 pb-1 bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] select-none rounded-md shadow-md duration-200 cursor-pointer`}
                                onClick={() => {

                                    router.push("/docs/user");

                                }}
                            >

                                <p className={"text-lg"}>Read more</p>

                                <GoogleIcon icon={"arrow_right_alt"} />

                            </div>

                        </div>

                        <div className={"flex flex-col gap-2 p-4 w-full bg-[#1e1e1e] border border-[#ffffff22] rounded-2xl shadow-md"}>

                            <h1 className={"font-bold text-2xl"}>Developer docs</h1>
                            <p className={"text-white/70"}>Learn how to develop using our platform (or teach your agent how to do it!)</p>

                            <div className={"flex flex-row gap-2 items-center"}>

                                <div className={`flex flex-row gap-1 items-center w-fit p-2 pt-1 pb-1 bg-[#2e2e2e] select-none rounded-md shadow-md duration-200 cursor-not-allowed`}>

                                    <p className={"text-lg"}>Read more</p>

                                </div>

                                <GoogleIcon icon={"error"} className={"select-none text-red-500"} />

                                <p className={"text-red-500"}>Under development</p>

                            </div>

                        </div>

                        <div className={"flex flex-col gap-2 p-4 w-full bg-[#1e1e1e] border border-[#ffffff22] rounded-2xl shadow-md"}>

                            <h1 className={"font-bold text-2xl"}>Legal documents</h1>
                            <p className={"text-white/70"}>Read how much of your data is sold to Palantir!</p>

                            <div className={"flex flex-row gap-2 items-center"}>

                                <div className={`flex flex-row gap-1 items-center w-fit p-2 pt-1 pb-1 bg-[#2e2e2e] select-none rounded-md shadow-md duration-200 cursor-not-allowed`}>

                                    <p className={"text-lg"}>Read more</p>

                                </div>

                                <GoogleIcon icon={"error"} className={"select-none text-red-500"} />

                                <p className={"text-red-500"}>Under development</p>

                            </div>

                        </div>

                    </div>

                </div>

                <Footer />

            </div>

            <Loading seconds={0.4} />

        </>

    );

}
