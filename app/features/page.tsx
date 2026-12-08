"use client"

import NavBar from "@/app/components/navbar/NavBar";
import Link from "next/link";
import Loading from "@/app/components/loading/Loading";
import { getAccentColor } from "@/app/lib/settings";
import {useEffect, useState} from "react";
import { Account } from "@/app/lib/types";
import { getIfUser } from "@/app/lib/calls";
import FAQElement from "@/app/components/faq-element/FAQElement";
import Footer from "@/app/components/footer/Footer";

export default function Home() {

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

  return (

      <>

          <div className={"mt-0 m-auto max-w-375 w-screen md:p-1 p-5"}>

              <NavBar />

              <div className={"flex flex-col gap-8 h-screen mt-30"}>

                  <div>

                      <h1 className={"text-6xl font-semibold"}>Features</h1>
                      <h3 className={"text-2xl"}>Reasons why you should use our service</h3>

                  </div>

                  <div className={"flex flex-col gap-4"}>

                      <div className={"flex md:flex-row flex-col gap-10 justify-between"}>

                          <div className={"flex flex-col gap-2 items-center w-full bg-[#161616] hover:bg-[#1e1e1e] border border-[#ffffff22] p-4 rounded-xl cursor-pointer duration-200"}>

                              <h1 className={"font-semibold text-3xl"}>Cost effective</h1>
                              <p>Our service is 100% free for everyone, no matter how many users you have.</p>

                          </div>

                          <div className={"flex flex-col gap-2 items-center w-full bg-[#161616] hover:bg-[#1e1e1e] border border-[#ffffff22] p-4 rounded-xl cursor-pointer duration-200"}>

                              <h1 className={"font-semibold text-3xl"}>Easy to use</h1>
                              <p>Made by developers, for developers, by using <a href={"https://oauth.net/2/"}>OAuth 2</a>.</p>

                          </div>

                      </div>

                  </div>

              </div>

          </div>

          <Loading seconds={1} />

      </>

  );

}
