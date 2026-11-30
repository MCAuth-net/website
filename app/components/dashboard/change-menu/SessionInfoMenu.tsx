import GoogleIcon from "@/app/components/icons/GoogleIcon";
import toast from "react-hot-toast";
import Menu2fa from "@/app/components/2fa-menu/2fa";
import getTimeAgo from "@/app/lib/settings";
import { Account, Session } from "@/app/lib/types";
import { Dispatch, SetStateAction, useState } from "react";
import { changePassword, deleteAccount, deleteSession, getUser } from "@/app/lib/calls";

export default function SessionInfoMenu(
    {
        user,
        setUser,
        session,
        menuOpen,
        setMenuOpen,
        siteColor
    }:
    {
        user: Account,
        setUser: Dispatch<SetStateAction<Account | null>>,
        session: Session | undefined,
        menuOpen: boolean,
        setMenuOpen: Dispatch<SetStateAction<boolean>>,
        siteColor: string
    }) {

    const [sudoMenu, setSudoMenu] = useState(false);

    const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

    const performDeauth = async () => {

        if (!session) return;

        const deleteRequest = await deleteSession(session.id);

        if (!deleteRequest.success) {

            toast.error(deleteRequest.error || "Internal server error");
            return false;

        }

        setSudoMenu(false);
        window.location.href = "/auth";
        return true;

    };

    const deauthHandler = async () => {

        const isSudo = await MFACheck();

        if (!isSudo) return false;

        return performDeauth();

    };

    const MFACheck = async (): Promise<boolean> => {

        const currentUser = await getUser();

        if (!currentUser) return false;
        if (!user["2fa"].includes("email")) return true;
        if (!user.email) return false;

        if (currentUser.sudo) return true;

        setSudoMenu(true);

        return false;

    };

    if (!session) return null;

    return (

        <>

            <div
                className={`block fixed top-0 left-0 w-screen h-screen bg-black/50 z-100 cursor-pointer ${menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"} transition-[opacity,h] duration-200 z-101`}
                onClick={() => {

                    setMenuOpen(false);

                }}
            ></div>

            <div className={
                     `fixed -bottom-300 right-[50%] translate-x-[50%] w-screen h-[85vh] md:bottom-[50%] md:right-[50%] md:translate-[50%] md:w-110 md:h-125 rounded-t-2xl md:rounded-xl shadow-xl shadow-[#00000033] bg-[#1e1e1e] z-101 ${menuOpen ? "opacity-100 bottom-0" : "opacity-0 -bottom-300 md:bottom-0 pointer-events-none"} transition-[opacity,bottom] md:transition-[opacity,height] duration-200 border border-[#ffffff22]`
                 }>

                <div
                    className={"hidden md:flex flex-col items-center justify-center absolute top-3 right-3 rounded-full bg-transparent hover:bg-[#2e2e2e] h-10 w-10 duration-200 z-100"}
                    onClick={() => {

                        setMenuOpen(false);

                    }}
                >

                    <GoogleIcon icon={"close"} className={"text-white/50 scale-125 cursor-pointer select-none"} />

                </div>

                <div className={`absolute opacity-100 flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2 items-center justify-center w-full"}>

                        <div className={"flex flex-row items-center justify-center rounded-full bg-[#1a1a1a] w-25 h-25 border border-[#ffffff22]"}>

                            <GoogleIcon
                                icon={["windows", "linux", "macos"].includes(session.os.toLowerCase()) ? "monitor" : "mobile"}
                                className={"select-none scale-200 text-transparent bg-clip-text bg-[linear-gradient(to_bottom,white,#6e6e6e)]"}
                            />

                        </div>

                        <h1 className={"text-2xl font-semibold"}>{ session.os } device</h1>

                        <div className={"flex flex-col gap-2 w-full"}>

                            <div className={"flex flex-row gap-5 justify-between w-full"}>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>Platform</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2"}>

                                        <p className={"font-mono"}>{ session.os || "Unavailable" }</p>

                                    </div>

                                </div>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>OS Version</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2"}>

                                        <p className={"font-mono"}>{ session.os_version || "Unavailable" }</p>

                                    </div>

                                </div>

                            </div>

                            <div className={"flex flex-row gap-5 justify-between w-full"}>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>Browser</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2"}>

                                        <p className={"font-mono"}>{ session.browser || "Unavailable" }</p>

                                    </div>

                                </div>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>Browser version</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2"}>

                                        <p className={"font-mono"}>{ session.browser_version || "Unavailable" }</p>

                                    </div>

                                </div>

                            </div>

                            <div className={"flex flex-row gap-5 justify-between w-full"}>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>Country</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2"}>

                                        <p className={"font-mono"}>{ regionNames.of(session.country) || "Unavailable" }</p>

                                    </div>

                                </div>

                                <div className={"flex flex-col items-start w-full"}>

                                    <p className={"font-semibold text-lg"}>Last used</p>

                                    <div className={"flex flex-row items-center w-full h-10 bg-[#1a1a1a] rounded-sm border border-[#ffffff22] p-2 overflow-x-scroll"}>

                                        <p className={"font-mono"}>{ getTimeAgo(session.last_use) || "Unavailable" }</p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#c83030dd] hover:bg-[#c83030] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                await deauthHandler();

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Deauthorize</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setMenuOpen(false);

                            }}
                        >

                            <p className={"text-lg select-none"}>Close</p>

                        </div>

                    </div>

                </div>

            </div>

            { sudoMenu && <Menu2fa user={user} setUser={setUser} siteColor={siteColor} onClose={() => {

                setMenuOpen(true);
                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }}
            onSuccess={async () => {

                setMenuOpen(true);
                setTimeout(() => {

                    setSudoMenu(false);

                    }, 200);

            }} /> }

        </>

    )

}