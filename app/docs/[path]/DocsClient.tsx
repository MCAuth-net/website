"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import Footer from "@/components/footer/Footer";
import DocsDisplay from "@/components/docs/DocsDisplay";
import { Account } from "@/lib/types";
import { getIfUser } from "@/lib/calls";
import { useEffect, useState } from "react";

export default function DocsClient({ path }: { path: string }) {

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

    return (

        <>

            <div className={"flex flex-col gap-8 min-h-screen mt-0 m-auto max-w-375 w-screen md:p-0 p-5"}>

                <NavBar />

                <div className={"flex flex-col flex-1 gap-8 items-center m-auto w-full lg:w-250 mt-30"}>

                    <DocsDisplay docs_path={path} />

                </div>

                <Footer />

            </div>

            <Loading seconds={0.4} />

        </>

    );

}