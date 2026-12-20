"use client"

import { getAccentColor } from "@/lib/settings";
import { useDashboard } from "@/components/context/DashboardContext";
import {Dispatch, SetStateAction, useEffect, useRef, useState} from "react";
import toast from "react-hot-toast";
import {
    generateCodeChallenge,
    generateCodeVerifier,
    generateOAuthState,
    updateClientSecret
} from "@/lib/calls";
import GoogleIcon from "@/components/icons/GoogleIcon";
import {Service} from "@/lib/types";
import {useRouter} from "next/navigation";

const URL_REGEX = /https?:\/\/(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}(?::\d{2,5})?(?:[\/?#][^\s]*)?/;

export default function ServiceOAuthMenu(
    {
        service,
        contentPage,
        token,
        setToken,
        urls,
        setUrls,
        privacyPolicy,
        setPrivacyPolicy,
        MFACheck
    }:
    {
        service: Service,
        contentPage: number,
        token: string,
        setToken: Dispatch<SetStateAction<string>>,
        urls: string[],
        setUrls: Dispatch<SetStateAction<string[]>>,
        privacyPolicy: string | null,
        setPrivacyPolicy: Dispatch<SetStateAction<string | null>>,
        MFACheck: () => Promise<boolean>
    }) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [showPPError, setShowPPError] = useState(false);
    const [showRError, setShowRError] = useState(false);
    const [showError, setShowError] = useState<Record<number, boolean>>({});

    const [copied, setCopied] = useState(false);
    const [addingUrl, setAddingUrl] = useState(false);
    const [addedUrl, setAddedUrl] = useState("");

    const [selectRedirectOpen, setSelectRedirectOpen] = useState(false);
    const [selectedUri, setSelectedUri] = useState<string | null>(null);
    const [selectedScopes, setSelectedScopes] = useState<Record<string, boolean>>({});
    const [extraRows, setExtraRows] = useState(0);
    const [pkce, setPkce] = useState<{ verifier: string; challenge: string; state: string } | null>(null);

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

    const scopes = getScopes();

    const authorizeUrl = selectedUri && scopes.length > 0 && pkce
        ? `https://mcauth.net/oauth2/authorize?${new URLSearchParams({
            client_id: String(service.id),
            response_type: "code",
            redirect_uri: selectedUri,
            scope: scopes.replace(/,/g, " "),
            state: pkce.state,
            code_challenge: pkce.challenge,
            code_challenge_method: "S256",
        }).toString()}`
        : null;

    useEffect(() => {

        let cancelled = false;

        (async () => {

            const verifier = generateCodeVerifier();
            const challenge = await generateCodeChallenge(verifier);

            if (cancelled) return;

            setPkce({
                verifier,
                challenge,
                state: generateOAuthState(),
            });

        })();

        return () => {
            cancelled = true;
        };

    }, []);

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

                    <div className={"flex flex-col gap-2 p-3 mt-3 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md"}>

                        <div className={"flex flex-col"}>

                            <p className={"text-lg"}>Service Information</p>

                        </div>

                        <div className={"grid grid-cols-1 md:grid-cols-3 gap-5 w-full"}>

                            <div className={"flex flex-col gap-1 w-full"}>

                                <p className={"text-md font-semibold"}>Client ID</p>

                                <div className={"relative flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] border border-[#ffffff22] focus:border-[#ffffff33] rounded-md outline-0 duration-200 transition-[border-width] cursor-not-allowed"}>

                                    <p className={"text-white/70"}>{ service.id }</p>

                                    <div
                                        className={`absolute right-1.5 flex flex-col items-center justify-center w-7 h-7 bg-[#${siteColor}dd] hover:bg-[#${siteColor}] border border-[#ffffff22] rounded-md shadow-md z-1 duration-200 cursor-pointer select-none`}
                                        onClick={async () => {

                                            await handleCopy(`${service.id}`);

                                        }}
                                    >

                                        <GoogleIcon icon={"content_copy"} className={"scale-90"} />

                                    </div>

                                </div>

                            </div>

                            <div className={"flex flex-col gap-1 w-full"}>

                                <p className={"text-md font-semibold"}>Secret Token</p>

                                <div className={"relative flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] border border-[#ffffff22] focus:border-[#ffffff33] rounded-md outline-0 duration-200 transition-[border-width] cursor-not-allowed"}>

                                    <p className={"text-white/70"}>{ token !== "" ? token : "Hidden for security" }</p>

                                    <div
                                        className={`absolute right-1.5 flex flex-col items-center justify-center w-7 h-7  border border-[#ffffff22] rounded-md shadow-md z-1 duration-200 ${token !== "" ? `cursor-pointer bg-[#${siteColor}dd] hover:bg-[#${siteColor}]` : "cursor-not-allowed bg-[#ffffff22]"} select-none`}
                                        onClick={async () => {

                                            if (token !== "") await handleCopy(token);

                                        }}
                                    >

                                        <GoogleIcon icon={"content_copy"} className={`scale-90 ${token !== "" ? "" : "text-white/70"}`} />

                                    </div>

                                    { token === "" && <div
                                        className={`absolute right-10 flex flex-col items-center justify-center w-7 h-7  border border-[#ffffff22] rounded-md shadow-md z-1 duration-200 cursor-pointer bg-[#${siteColor}dd] hover:bg-[#${siteColor}] select-none`}
                                        onClick={async () => {

                                            await handleResetSecret();

                                        }}
                                    >

                                        <GoogleIcon icon={"refresh"} className={`scale-90`} />

                                    </div> }

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-col gap-2 p-3 mt-3 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md"}>

                        <div className={"flex flex-col"}>

                            <p className={"text-lg"}>Privacy Policy</p>

                            <p className={"text-sm text-white/75"}>Enter your service&#39;s privacy policy, so users can read it.</p>

                        </div>

                        <div className={"flex flex-col gap-1 mt-3"}>

                            <div className={"flex flex-col"}>

                                <input
                                    className={`flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] ${showPPError ? "border-2 border-[#c83030] " : "border border-[#ffffff22] focus:border-[#ffffff33]"} rounded-md select-none outline-0 duration-200 transition-[border-width]`}
                                    type={"text"}
                                    placeholder={"https://example.com/privacy-policy"}
                                    defaultValue={privacyPolicy || ""}
                                    onBlur={(e) => {

                                        const value = e.target.value;

                                        setPrivacyPolicy(value);

                                    }}
                                    onChange={(e) => {

                                        setShowPPError(e.target.value.length > 0 && !URL_REGEX.test(e.target.value));

                                    }}
                                />

                                { showPPError && <p className={"text-sm font-semibold text-red-500"}>Not a valid URL</p> }

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-col gap-2 p-3 mt-3 bg-[#2e2e2e] border border-[#ffffff22] rounded-md shadow-md"}>

                        <div className={"flex flex-col"}>

                            <p className={"text-lg"}>Redirects</p>

                            <p className={"text-sm text-white/75"}>You must specify atr least one URI for authentication to work. If you pass a URI in an OAuth request, it must exactly match one of the URIs you enter here.</p>

                        </div>

                        <div className={"flex flex-col gap-1 mt-3"}>

                            { urls.map((url, index) => {

                                return (

                                    <div className={"flex flex-row gap-2 items-center"} key={index}>

                                        <input
                                            className={`flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] ${showError[index] ? "border-2 border-[#c83030] " : "border border-[#ffffff22] focus:border-[#ffffff33]"} rounded-md select-none outline-0 duration-200 transition-[border-width]`}
                                            type={"text"}
                                            defaultValue={url}
                                            onBlur={(e) => {

                                                const value = e.currentTarget.value;

                                                if (!value) return;

                                                setUrls(prev => prev.map((u, i) => (i === index ? value : u)));

                                            }}
                                            onChange={(e) => {

                                                const value = e.target.value;
                                                const hasError = !URL_REGEX.test(value);

                                                setShowError(prev => ({ ...prev, [index]: hasError }));

                                            }}
                                        />

                                        <GoogleIcon
                                            icon={"close"}
                                            className={"select-none cursor-pointer"}
                                            onClick={() => {

                                                setUrls(prev => prev.filter((_, i) => i !== index));

                                            }}
                                        />

                                    </div>

                                )

                            })}

                            { extraRows > 0 &&

                                <div className={"flex flex-row gap-2 items-center"}>

                                    <input
                                        className={`flex flex-row items-center w-full h-10 pr-3 pl-3 bg-[#262626] ${showRError ? "border-2 border-[#c83030] " : "border border-[#ffffff22] focus:border-[#ffffff33]"} rounded-md select-none outline-0 duration-200 transition-[border-width]`}
                                        type={"text"}
                                        defaultValue={""}
                                        placeholder={"https://example.com/callback"}
                                        onBlur={(e) => {

                                            const value = e.currentTarget.value.trim();

                                            if (!value) return;

                                            setUrls(prev => [...prev, value]);
                                            setExtraRows(0);

                                            e.currentTarget.value = "";

                                        }}
                                        onChange={(e) => {

                                            setShowRError(e.target.value.length > 0 && !URL_REGEX.test(e.target.value));

                                        }}
                                    />

                                    <GoogleIcon
                                        icon={"close"}
                                        className={"select-none cursor-pointer"}
                                        onClick={() => {

                                            setExtraRows(0);

                                        }}
                                    />

                                </div>

                            }

                            { showRError && <p className={"text-sm font-semibold text-red-500"}>Not a valid URL</p> }

                            { extraRows < 1 && <div
                                className={`flex flex-row gap-1 items-center justify-center w-fit p-1 pr-2 pl-2 mt-2 bg-[#${siteColor}dd] hover:bg-[#${siteColor}] border border-[#ffffff22] rounded-md shadow-md duration-200 select-none cursor-pointer`}
                                onClick={() => {

                                    setExtraRows(prev => prev + 1);

                                }}
                            >

                                <GoogleIcon icon={"add"} />

                                <p>Add URI</p>

                            </div> }

                        </div>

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

                                    <GoogleIcon icon={"check"} className={`${isToggled("email") ? "opacity-100 scale-80" : "opacity-0 scale-0"} duration-200`} />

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

                                    <GoogleIcon icon={"check"} className={`${isToggled("alts") ? "opacity-100 scale-80" : "opacity-0 scale-0"} duration-200`} />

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

                                    <GoogleIcon icon={"check"} className={`${isToggled("ipinfo") ? "opacity-100 scale-80" : "opacity-0 scale-0"} duration-200`} />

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

                                    <div className={`absolute left-0 top-9.75 w-full h-min-10 max-h-30 bg-[#262626] border border-[#ffffff22] rounded-b-md shadow-md ${selectRedirectOpen ? "opacity-100" : "opacity-0 pointer-events-none"} overflow-hidden overflow-y-scroll z-1`}>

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

                        { authorizeUrl && pkce && <div className={"flex flex-col gap-1 mt-3"}>

                            <p className={"text-md font-semibold"}>Generated URL</p>

                            <div className={"relative flex flex-row items-center gap-2 w-full min-h-10 py-2 pr-10 pl-3 bg-[#262626] border border-[#ffffff22] rounded-md"}>

                                <p className={"text-sm break-all"}>{authorizeUrl}</p>

                                <div
                                    className={`absolute right-2 top-2 flex flex-col items-center justify-center w-6 h-6 p-2 bg-[#${siteColor}] border border-[#ffffff22] select-none rounded-md cursor-pointer`}
                                    onClick={async () => {

                                        await handleCopy(authorizeUrl);

                                    }}
                                >

                                    <GoogleIcon icon={"content_copy"} className={`scale-75`} />

                                </div>

                            </div>

                            <p className={"text-md font-semibold mt-2"}>Code verifier</p>

                            <div className={"relative flex flex-row items-center gap-2 w-full min-h-10 py-2 pr-10 pl-3 bg-[#262626] border border-[#ffffff22] rounded-md"}>

                                <p className={"font-mono text-sm break-all"}>{pkce.verifier}</p>

                                <div
                                    className={`absolute right-2 top-2 flex flex-col items-center justify-center w-6 h-6 p-2 bg-[#${siteColor}] border border-[#ffffff22] select-none rounded-md cursor-pointer`}
                                    onClick={async () => {

                                        await handleCopy(pkce.verifier);

                                    }}
                                >

                                    <GoogleIcon icon={"content_copy"} className={`scale-75`} />

                                </div>

                            </div>

                            <p className={"text-sm text-white/75"}>Keep this verifier secret. Use it when exchanging the authorization code for an access token.</p>

                        </div> }

                    </div>

                </div>

            </div>

        </div>

    )

}