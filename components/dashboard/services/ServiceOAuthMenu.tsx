"use client"

import { getAccentColor } from "@/lib/settings";
import { useDashboard } from "@/components/context/DashboardContext";
import {Dispatch, SetStateAction, useEffect, useRef, useState} from "react";
import toast from "react-hot-toast";
import {getUser, updateClientSecret} from "@/lib/calls";
import GoogleIcon from "@/components/icons/GoogleIcon";
import {Service} from "@/lib/types";
import {useRouter} from "next/navigation";

export default function ServiceOAuthMenu(
    {
        service,
        contentPage,
        token,
        setToken,
        urls,
        setUrls,
        MFACheck
    }:
    {
        service: Service,
        contentPage: number,
        token: string,
        setToken: Dispatch<SetStateAction<string>>,
        urls: string[],
        setUrls: Dispatch<SetStateAction<string[]>>,
        MFACheck: () => Promise<boolean>
    }
    ) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [copied, setCopied] = useState(false);
    const [addingUrl, setAddingUrl] = useState(false);
    const [addedUrl, setAddedUrl] = useState("");

    const [selectRedirectOpen, setSelectRedirectOpen] = useState(false);
    const [selectedUri, setSelectedUri] = useState<string | null>(null);
    const [selectedScopes, setSelectedScopes] = useState<Record<string, boolean>>({});

    const handleResetSecret = async () => {

        const isSudo = await MFACheck();
        if (!isSudo) return false;

        const resetRequest = await updateClientSecret({ id: service?.id });

        if (!resetRequest.success) {

            toast.error(resetRequest.error || "Client reset failed.");

        } else {

            toast.success("Secret reset successfully!");

            setToken(resetRequest.secret ? resetRequest.secret : "");

        }

    };

    const isToggled = (key: string): boolean => {

        return selectedScopes[key] || false;

    };

    const getScopes = (): string => {

        let scopes: string = "";

        for (const[key, value] of Object.entries(selectedScopes)) {

            if (value) scopes = `${scopes}${scopes.length <= 0 ? "" : ","}${key}`;

        }

        return scopes;

    };

    const handleCopy = async (text: string) => {

        await navigator.clipboard.writeText(text);
        toast.success("Copied to clipboard!");

    };

    useEffect(() => {

        function handleClick(e: PointerEvent) {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setSelectRedirectOpen(false);
            }

        }

        document.addEventListener("pointerdown", handleClick);

        return () => {
            document.removeEventListener("pointerdown", handleClick);
        };

    }, []);

    return (

        <div className={`flex-col md:flex-row gap-10 w-full ${contentPage === 1 ? "opacity-100 flex" : "opacity-0 pointer-events-none hidden"} duration-200 transition-opacity`}>

            <div className={"flex flex-col gap-3 w-full"}>

                <div className={"flex flex-col gap-2"}>

                    <div className={"flex flex-col"}>

                        <p>Secret token</p>

                        <p className={"text-sm text-white/75"}>This token is used to verify you own the Service, keep it a secret!</p>

                    </div>

                    { token !== "" && <div className={"flex flex-col"}>

                        <p>Token</p>

                        <p className={"text-sm text-white/75"}>This is a super secret token, do not share it with anyone!</p>

                    </div> }

                    <div className={"flex flex-row items-center gap-2"}>

                        { token !== "" && <>

                            <p className={"font-mono font-semibold"}>{ token }</p>

                            <div
                                className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                                onClick={async () => {

                                    if (copied) return;

                                    await navigator.clipboard.writeText(token);
                                    setCopied(true);
                                    toast.success("Token copied successfully!");

                                    setTimeout(() => {

                                        setCopied(false);

                                    }, 3000);

                                }}
                            >

                                <p className={"select-none"}>{ !copied ? "Copy" : "Copied" }</p>

                            </div>

                            <div
                                className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                                onClick={() => {

                                    setToken("");

                                }}
                            >

                                <p className={"select-none"}>Hide</p>

                            </div>

                        </> }

                        { token === "" && <div
                            className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                            onClick={async () => {

                                await handleResetSecret();

                            }}
                        >

                            <p className={"select-none"}>Reset token</p>

                        </div> }

                    </div>

                </div>

                <div className={"flex flex-col gap-2"}>

                    <div className={"flex flex-col"}>

                        <p>Callbacks</p>

                        <p className={"text-sm text-white/75"}>Set the callback urls of the service.</p>

                    </div>

                    <div className={"flex flex-row gap-2 items-start p-1 w-full md:min-w-150 md:w-fit overflow-x-scroll h-11 bg-[#1a1a1a] rounded-md shadow-md border border-[#ffffff22]"}>

                        <div
                            className={"flex flex-col items-center justify-center h-full pl-1"}
                            onClick={() => {

                                setAddingUrl(!addingUrl);

                            }}
                        >

                            <GoogleIcon icon={addingUrl ? "remove" : "add"} className={"select-none text-white/70 hover:text-white duration-200 cursor-pointer"} />

                        </div>

                        { addingUrl && <div className={"flex flex-row gap-2 items-center w-fit h-full pr-2 pl-2 bg-[#262626] border border-[#ffffff22] rounded-md shrink-0"}>

                            <input
                                type={"text"}
                                className={"outline-0"}
                                placeholder={"http://localhost:3000/callback"}
                                value={addedUrl}
                                onChange={(e) => { setAddedUrl(e.target.value); }}
                            />

                            <div className={"relative flex flex-row items-center w-1"}>

                                <GoogleIcon
                                    icon={"add"}
                                    className={"absolute -left-2.5 select-none text-white/70 hover:text-white scale-50 duration-200 cursor-pointer"}
                                    onClick={() => {

                                        setAddingUrl(false);
                                        setAddedUrl("");
                                        setUrls([addedUrl, ...urls]);

                                    }}
                                />

                            </div>

                        </div> }

                        { urls.map((url, index) => (

                            <div
                                className={"flex flex-row gap-2 items-center w-fit h-full pr-2 pl-2 bg-[#262626] border border-[#ffffff22] rounded-md shrink-0"}
                                key={index}
                            >

                                <p>{ url }</p>

                                <div className={"relative flex flex-row items-center w-1"}>

                                    <GoogleIcon
                                        icon={"close"}
                                        className={"absolute -left-2.5 select-none text-white/70 hover:text-red-400 scale-50 duration-200 cursor-pointer"}
                                        onClick={() => {

                                            setUrls(prev => prev.filter((_, i) => i !== index));

                                        }}
                                    />

                                </div>

                            </div>

                        ))}

                    </div>

                    <div className={"flex flex-col gap-2 p-3 mt-3 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md"}>

                        <div className={"flex flex-col"}>

                            <p className={"text-lg"}>OAuth2 URL Generator</p>

                            <p className={"text-sm text-white/75"}>Generate an invite link for your application by clicking the scopes and permissions it needs to function, then share the URL with others. These selections only build the URL and aren&#39;t saved to your application.</p>

                        </div>

                        <p className={"text-md font-semibold"}>Scopes</p>

                        <div className={"grid grid-cols-1 md:grid-cols-3 gap-5 w-full min-h-15 p-3 pt-4 pb-4 bg-[#3e3e3e] border border-[#ffffff22] rounded-md"}>

                            <label
                                className={"flex flex-row gap-2 items-center w-fit cursor-pointer select-none"}
                                onClick={() => {

                                    setSelectedScopes(prevState => ({
                                        ...prevState,
                                        "email": !prevState["email"]
                                    }));

                                }}
                            >

                                <div className={`flex flex-col items-center justify-center w-5 h-5 ${isToggled("email") ? `bg-[#${siteColor}]` : ""} border border-[#ffffff22] rounded-sm duration-200`}>

                                    <GoogleIcon icon={"check"} className={`${isToggled("email") ? "opacity-100 scale-90" : "opacity-0 scale-0"} duration-200`} />

                                </div>

                                <p>email</p>

                            </label>

                            <label
                                className={"flex flex-row gap-2 items-center w-fit cursor-pointer select-none"}
                                onClick={() => {

                                    setSelectedScopes(prevState => ({
                                        ...prevState,
                                        "alts": !prevState["alts"]
                                    }));

                                }}
                            >

                                <div className={`flex flex-col items-center justify-center w-5 h-5 ${isToggled("alts") ? `bg-[#${siteColor}]` : ""} border border-[#ffffff22] rounded-sm duration-200`}>

                                    <GoogleIcon icon={"check"} className={`${isToggled("alts") ? "opacity-100 scale-90" : "opacity-0 scale-0"} duration-200`} />

                                </div>

                                <p>alts</p>

                            </label>

                            <label
                                className={"flex flex-row gap-2 items-center w-fit cursor-pointer select-none"}
                                onClick={() => {

                                    setSelectedScopes(prevState => ({
                                        ...prevState,
                                        "ipinfo": !prevState["ipinfo"]
                                    }));

                                }}
                            >

                                <div className={`flex flex-col items-center justify-center w-5 h-5 ${isToggled("ipinfo") ? `bg-[#${siteColor}]` : ""} border border-[#ffffff22] rounded-sm duration-200`}>

                                    <GoogleIcon icon={"check"} className={`${isToggled("ipinfo") ? "opacity-100 scale-90" : "opacity-0 scale-0"} duration-200`} />

                                </div>

                                <p>ipinfo</p>

                            </label>

                        </div>

                        <div className={"flex flex-col gap-1 mt-3"}>

                            <p className={"text-md font-semibold"}>Select redirect URI</p>

                            <div className={"relative"}>

                                <div
                                    className={`flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] border border-[#ffffff22] ${selectRedirectOpen ? "rounded-t-md" : "rounded-md"} cursor-pointer select-none`}
                                    ref={dropdownRef}
                                    onClick={() => {

                                        setSelectRedirectOpen(!selectRedirectOpen);

                                    }}
                                >

                                    {
                                        service.redirect_uris.length <= 0
                                            ?
                                            ( <p className={"text-white/70"}>No service found</p> )
                                            :
                                            ( <p>{ selectedUri || "Select" }</p> )
                                    }

                                    <div className={"absolute right-2 bottom-1/2 translate-y-[50%] flex flex-col select-none"}>

                                        <GoogleIcon icon={"keyboard_arrow_down"} className={selectRedirectOpen ? "rotate-180" : ""} />

                                    </div>

                                    <div className={`absolute left-0 top-[39px] w-full h-min-10 max-h-30 bg-[#262626] border border-[#ffffff22] rounded-b-md shadow-md ${selectRedirectOpen ? "opacity-100" : "opacity-0 pointer-events-none"} overflow-hidden overflow-y-scroll z-1`}>

                                        { service.redirect_uris.map((uri, index) => {

                                            if (uri == selectedUri) return null;

                                            return (

                                                <div
                                                    key={index}
                                                    className={"flex flex-row p-2 w-full h-10 hover:bg-[#ffffff22] duration-200 cursor-pointer"}
                                                    onClick={() => {

                                                        setSelectedUri(uri);

                                                    }}
                                                >

                                                    <p>{ uri }</p>

                                                </div>

                                            )
                                        })}

                                        { service.redirect_uris.length - (selectedUri !== null ? 1 : 0) <= 0 && (

                                            <div className={"flex flex-row p-2 w-full h-10 select-none"}>

                                                <p className={"text-"}>No uris left...</p>

                                            </div>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>

                        { selectedUri && getScopes().length > 0 && <div className={"flex flex-col gap-1 mt-3"}>

                            <p className={"text-md font-semibold"}>Generated URL</p>

                            <div className={"relative flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] border border-[#ffffff22] rounded-md"}>

                                <p>https://mcauth.net/oauth2/authorize?client={service.id}&redirect_uri={selectedUri}&scope={getScopes()}</p>

                                <div
                                    className={`absolute right-2 flex flex-col items-center justify-center w-6 h-6 p-2 bg-[#${siteColor}] border border-[#ffffff22] select-none rounded-md cursor-pointer`}
                                    onClick={async () => {

                                        await handleCopy(`https://mcauth.net/oauth2/authorize?client=${service.id}&redirect_uri=${selectedUri}&scope=${getScopes()}`);

                                    }}
                                >

                                    <GoogleIcon icon={"content_copy"} className={`scale-75`} />

                                </div>

                            </div>

                        </div> }

                    </div>

                </div>

            </div>

        </div>

    )

}