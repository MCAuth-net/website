"use client"

import NavBar from "@/components/navbar/NavBar";
import Loading from "@/components/loading/Loading";
import ServerSection from "@/components/server-section/ServerSection";
import LoginForm from "@/app/account/auth/LoginForm";
import { useEffect } from "react";
import { requireNoUser } from "@/lib/calls";
import "./auth.css";

export default function Page() {

    useEffect(() => {

        void requireNoUser();

    }, [])

    return (

        <>

            <div className={"mt-0 m-auto max-w-375 w-screen md:p-1 p-5"}>

                <NavBar />

                <LoginForm />

            </div>

            <Loading seconds={1} />

        </>

    )

}