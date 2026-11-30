"use client"

import GoogleIcon from "@/app/components/icons/GoogleIcon";
import toast from "react-hot-toast";
import Menu2fa from "@/app/components/2fa-menu/2fa";
import getTimeAgo, { getAccentColor } from "@/app/lib/settings";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Account, Session } from "@/app/lib/types";
import { deleteSession, getCountry, getSessions, getUser } from "@/app/lib/calls";
import { UAParser } from "ua-parser-js";
import SessionInfoMenu from "@/app/components/dashboard/change-menu/SessionInfoMenu";

export default function SessionsSettings({ user, setUser, open, saving, setSaving, siteColor = getAccentColor(user) }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, open: boolean, saving: boolean, setSaving: Dispatch<SetStateAction<boolean>>, siteColor: string }) {

    const { browser, os } = new UAParser().getResult();
    const [country, setCountry] = useState<string | null>(null);
    const [sessions, setSessions] = useState<Session[] | null>(null);
    const [sudoMenu, setSudoMenu] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [clickedId, setClickedId] = useState(-1);

    const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

    useEffect(() => {

        let cancelled = false;

        getCountry().then((c) => {

            if (!cancelled) setCountry(c);

        });

        getSessions().then((s) => {

            if (!cancelled && !("success" in s)) setSessions(
                s
                    .sort((a, b) => b.last_use - a.last_use)
                    .filter((session, _) => session.id !== user.id)
            );

        });


        return () => {

            cancelled = true;

        };

    }, []);

    const removeSession = async (id: number): Promise<void> => {

        setClickedId(id);

        const isSudo = await MFACheck();
        if (!isSudo) return;

        const removeRequest = await deleteSession(id);

        if (removeRequest.success) {

            toast.success("Session deleted!");

            getSessions().then((s) => {

                if (!("success" in s)) setSessions(s);

            });

        } else {

            toast.error(removeRequest.error || "Internal server error");

        }

    }

    const MFACheck = async (): Promise<boolean> => {

        const currentUser = await getUser();

        if (!currentUser) return false;
        if (!user["2fa"].includes("email")) return true;
        if (!user.email) return false;

        if (currentUser.sudo) return true;

        setSudoMenu(true);

        return false;

    };

    return (

        <>

            <div className={`absolute flex flex-col gap-2 p-4 w-full h-min m-2 bg-[#1a1a1a] rounded-md shadow-md ${open ? "opacity-100" : "opacity-0 pointer-events-none"} duration-200 transition-opacity`}>

                <div>

                    <h2 className={"text-2xl font-semibold"}>Sessions</h2>
                    <p className={"text-sm text-white/70"}>Manage logged in devices</p>

                </div>

                <div className={"flex flex-col gap-2"}>

                    <div className={"flex flex-col gap-2 mt-3"}>

                        <h2 className={"font-semibold text-white/70"}>Current Device</h2>

                        <div className={"flex flex-row items-center justify-between p-2 pr-5 pl-7 border border-[#ffffff22] rounded-md w-full h-20"}>

                            <div className={"flex flex-row gap-5 items-center"}>

                                <div className={"flex flex-col items-center"}>

                                    <GoogleIcon
                                        icon={["windows", "linux", "macos"].includes(os.name != null ? os.name.toLowerCase() : "") ? "monitor" : "mobile"}
                                        className={"select-none scale-200 text-transparent bg-clip-text bg-[linear-gradient(to_bottom,white,#3e3e3e)]"}
                                    />

                                </div>

                                <div className={"flex flex-col pr-2 pl-2 select-none"}>

                                    <p className={"font-semibold"}>{ os.name } <span className={"text-white/70"}>• { browser.name }</span></p>
                                    <p className={"text-sm text-white/70"}>{ country }</p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                <div className={"flex flex-col gap-2 mt-3"}>

                    <h2 className={"font-semibold text-white/70"}>Other Devices</h2>

                    {sessions && sessions.map((session) => (

                            <div
                                className={"flex flex-row items-center justify-between p-2 pr-5 pl-7 border border-[#ffffff22] rounded-md w-full h-20 hover:bg-[#232323] duration-200 cursor-pointer"}
                                onClick={() => {

                                    setClickedId(session.id);
                                    setMenuOpen(true);

                                }}
                                key={session.id}
                            >

                                <div className={"flex flex-row gap-5 items-center"}>

                                    <div className={"flex flex-col items-center"}>

                                        {

                                            <GoogleIcon
                                                icon={["windows", "linux", "macos"].includes(session.os.toLowerCase()) ? "monitor" : "mobile"}
                                                className={"select-none scale-200 text-transparent bg-clip-text bg-[linear-gradient(to_bottom,white,#3e3e3e)]"}
                                            />

                                        }

                                    </div>

                                    <div className={"flex flex-col pr-2 pl-2 select-none"}>

                                        <p className={"font-semibold"}>{ session.os } <span className={"text-white/70"}>• { session.browser }</span></p>
                                        <p className={"text-sm text-white/70"}>{ regionNames.of(session.country) } · { getTimeAgo(session.last_use) }  </p>

                                    </div>

                                </div>

                                <div
                                    className={"flex flex-row"}
                                    onClick={async (e) => {

                                        e.stopPropagation();
                                        await removeSession(session.id);

                                    }}
                                >

                                    <GoogleIcon icon={"close"} className={"select-none text-white/70 hover:bg-[#2e2e2e] rounded-full p-1 cursor-pointer duration-200"} />

                                </div>

                            </div>

                    ))}

                </div>

            </div>

            { sudoMenu && <Menu2fa user={user} setUser={setUser} siteColor={siteColor} onClose={() => {

                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }}
            onSuccess={async () => {

                await removeSession(clickedId);

                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }} /> }

            <SessionInfoMenu
                user={user}
                setUser={setUser}
                session={sessions?.find((s) => s.id === clickedId)}
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
                siteColor={siteColor}
            />

        </>

    )

}