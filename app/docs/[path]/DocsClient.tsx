"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import Footer from "@/components/footer/Footer";
import DocsDisplay from "@/components/docs/DocsDisplay";
import GoogleIcon from "@/components/icons/GoogleIcon";
import { Account } from "@/lib/types";
import { getIfUser } from "@/lib/calls";
import { useEffect, useState } from "react";
import { getAccentColor } from "@/lib/settings";
import { useRouter } from "next/navigation";

export default function DocsClient({ path }: { path: string }) {

    const router = useRouter();

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

    return (

        <>

            <div className={"flex flex-col gap-8 min-h-screen mt-0 m-auto max-w-375 w-screen"}>

                <NavBar />

                <div className={"relative flex flex-col flex-1 gap-8 items-center m-auto w-full lg:w-250 mt-30 p-5"}>

                    <div
                        className={`absolute top-7 right-2 hidden lg:flex flex-col p-1 bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] rounded-md shadow-md select-none duration-200 cursor-pointer`}
                        onClick={() => {

                            router.push("/docs");

                        }}
                    >

                        <GoogleIcon icon={"arrow_back"} />

                    </div>

                    <DocsDisplay docs_path={path} />

                </div>

                <Footer />

            </div>

            <Loading seconds={0.4} />

        </>

    );

}