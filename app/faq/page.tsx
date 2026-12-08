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

                  <div className={"text-center"}>

                      <h1 className={"text-6xl font-semibold"}>FAQ</h1>
                      <h3 className={"text-2xl"}>Frequently Asked Questions</h3>

                  </div>

                  <div className={"flex flex-col gap-2 items-center"}>

                      <FAQElement question={"What is MCAuth?"} answer={"MCAUth is a service for authenticating your users' Minecraft account! They connect to one of our authentication servers, and you can connect their Minecraft account to your website trough [OAuth 2](https://oauth.net/2/), sparing you resources and making development easier for you. You can also monitor alt accounts and block users who use a VPN."} />
                      <FAQElement question={"Does this work?"} answer={"No! The website doesn't work currently. It's still WIP, but you can join our [Discord server](https://discord.gg/hYpt5mf4PD) for future updates."} />
                      <FAQElement question={"How much does ____ plan cost?"} answer={"The use of this service is completely free for everyone, unless you use this to scam people."} />
                      <FAQElement question={"Help! I got scammed!"} answer={"If you lost access to your account trough this service, please join our [Discord server](https://discord.gg/hYpt5mf4PD) and report any evidence you have so we can take action. If someone impersonated our website, we cannot help you, but it's best if you still send us the site so we can report them."} />
                      <FAQElement question={"I found a bug!!!"} answer={"Please report it in our [Discord server](https://discord.gg/hYpt5mf4PD), or you can try to fix it yourself, and make a pull request to our [Repositories](https://github.com/MCAuth-net)."} />
                      <FAQElement question={"I need help!!! >.<"} answer={"You can open a ticket in our [Discord server](https://discord.gg/hYpt5mf4PD), or read our [Documentation](/docs)."} />

                  </div>

              </div>

          </div>

          <Loading seconds={1} />

      </>

  );

}
