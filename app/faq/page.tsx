"use client"

import NavBar from "@/app/components/navbar/NavBar";
import Link from "next/link";
import Loading from "@/app/components/loading/Loading";
import { getAccentColor } from "@/app/lib/settings";
import {useEffect, useState} from "react";
import { Account } from "@/app/lib/types";
import { getIfUser } from "@/app/lib/calls";
import FAQElement from "@/app/components/faq-element/FAQElement";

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

                  <div className={"text-center"}>

                      <h1 className={"text-6xl font-semibold"}>FAQ</h1>
                      <h3 className={"text-2xl"}>Frequently Asked Questions</h3>

                  </div>

                  <div className={"flex flex-col gap-2 items-center"}>

                      <FAQElement question={"Does this work?"} answer={"Yes! asdasdhshdashdjkahsdkjhaskdjhsakdjahskdjhasdkjahsdkjhasjkdahsdkjsahdkjashdkjsahdjkashd"} />
                      <FAQElement question={"Does this work?"} answer={"Yes! asdasdhshdashdjkahsdkjhaskdjhsakdjahskdjhasdkjahsdkjhasjkdahsdkjsahdkjashdkjsahdjkashd"} />

                  </div>

              </div>

          </div>

          <Loading seconds={1} />

      </>

  );

}
