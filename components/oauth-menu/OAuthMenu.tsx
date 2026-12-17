"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import { getAccentColor, getInitials, getScopeDescription, prettyNumber } from "@/lib/settings";
import { Account, Service } from "@/lib/types";
import { useEffect, useState } from "react";

const LOADING = 0.4;
const REDIRECT_TIME = 3 * 1000;

const messages = [
    "Read you a bedtime story",
    "Leak secret documents on War Thunder forums",
    "YEET THE CROISSANT",
    "Argue with your microwave",
    "Declare war on Luxembourg",
    "Eat cereal with a fork"
]

export default function OAuthMenu(
    {
        user,
        siteColor,
        service,
        scopes,
        redirectUri,
        state,
        codeChallenge,
        responseType,
        codeChallengeMethod,
    }:
    {
        user: Account,
        siteColor: string,
        service: Service,
        scopes: string[],
        redirectUri?: string,
        state?: string,
        codeChallenge?: string,
        responseType?: string,
        codeChallengeMethod?: string,
    }
) {

    const [page, setPage] = useState(0);
    const [redirectTimer, setRedirectTimer] = useState(REDIRECT_TIME / 1000);
    const [redirectTo, setRedirectTo] = useState<string | null>(null);
    const [servicePfp, setServicePfp] = useState<string | null>(null);
    const [randomMessage, setRandomMessage] = useState("");
    const [approved, setApproved] = useState(false);

    const creation = new Date(service.created).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });

    useEffect(() => {

        (async () => {

            try {

                const response = await fetch(
                    `https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(service.id)}`
                );

                if (!response.ok) return;

                const blob = await response.blob();
                setServicePfp(URL.createObjectURL(blob));

            } catch (err) {

                console.error("Failed to fetch profile picture:", err);

            }

        })();

        if (messages.length === 0) return;

        const randomIndex = Math.floor(Math.random() * messages.length);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRandomMessage(messages[randomIndex]);

        const timer = setTimeout(() => setPage(1), LOADING * 1000);
        return () => clearTimeout(timer);

    }, [service.id]);

    useEffect(() => {

        if (page !== 3 || redirectTimer <= 0) return;

        const timer = setTimeout(() => setRedirectTimer(t => t - 1), 1000);
        return () => clearTimeout(timer);

    }, [page, redirectTimer]);

    useEffect(() => {

        if (page === 3 && redirectTimer <= 0 && redirectTo) {

            window.location.assign(redirectTo);

        }

    }, [page, redirectTimer, redirectTo]);

    const getAuthParams = () => {

        const params = typeof window !== "undefined"
            ? new URLSearchParams(window.location.search)
            : new URLSearchParams();

        return {
            redirectUri: redirectUri ?? params.get("redirect_uri") ?? "",
            state: state ?? params.get("state") ?? "",
            codeChallenge: codeChallenge ?? params.get("code_challenge") ?? "",
            responseType: responseType ?? params.get("response_type") ?? "code",
            codeChallengeMethod: codeChallengeMethod ?? params.get("code_challenge_method") ?? "S256",
            scope: scopes.length > 0 ? scopes.join(" ") : (params.get("scope") ?? ""),
        };

    };

    const handleAuthorization = () => {

        const auth = getAuthParams();

        if (!auth.redirectUri || !auth.state || !auth.codeChallenge || !auth.responseType || !auth.codeChallengeMethod) {

            setPage(3);
            return;

        }

        const query = new URLSearchParams({
            client_id: String(service.id),
            response_type: auth.responseType,
            redirect_uri: auth.redirectUri,
            scope: auth.scope,
            state: auth.state,
            code_challenge: auth.codeChallenge,
            code_challenge_method: auth.codeChallengeMethod,
        });

        setRedirectTo(`https://api.mcauth.net/v1/oauth2/authorize?${query.toString()}`);
        setApproved(true);
        setPage(3);

    };

    const handleCancel = () => {

        const auth = getAuthParams();

        if (!auth.redirectUri) {

            setPage(3);
            return;

        }

        try {

            const url = new URL(auth.redirectUri);
            url.searchParams.set("error", "access_denied");
            url.searchParams.set("error_description", "The user denied the authorization request");

            if (auth.state) url.searchParams.set("state", auth.state);

            setRedirectTo(url.toString());

        } catch {

            setRedirectTo(null);

        }

        setPage(3);

    };


    return (

        <>

                <div className={`absolute bottom-[50%] right-[50%] flex flex-col gap-2 items-center translate-[50%] w-full sm:w-110 ${page == 0 ? "h-60" : page == 1 ? "min-h-155" : "h-70"} p-6 bg-[#1a1a1a] border border-[#ffffff22] rounded-2xl shadow-md duration-300 transition-[height] overflow-hidden`}>

                    <div className={`absolute inset-0 ${page == 0 ? "opacity-100" : "opacity-0 pointer-events-none"} duration-300 transition-opacity`} />

                    <div className={`flex flex-col gap-2 items-center ${page == 1 ? "opacity-100" : "opacity-0 pointer-events-none"} duration-300 transition-opacity`}>

                        <div className={`flex flex-row gap-2 items-center p-2 m-2 text-center select-none`}>

                            <div className={"relative flex flex-col items-center justify-center text-4xl font-mono w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md overflow-hidden"}>

                                {
                                    servicePfp ?
                                        <img
                                            src={servicePfp}
                                            alt={"Service profile picture"}
                                            className={"select-none w-full h-full object-cover"}
                                        />
                                            :
                                        <p className="font-mono text-4xl select-none">{ getInitials(service.name) }</p>
                                }

                            </div>

                            <div className={"flex flex-row gap-1 items-center justify-center font-bold text-white/30 w-10 select-none"}>

                                <p>.</p>
                                <p>.</p>
                                <p>.</p>

                            </div>

                            <div className={"relative w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md overflow-hidden select-none"}>

                                <div className={"relative flex flex-col items-center justify-center text-4xl font-mono w-20 h-20 bg-[#2e2e2e] border border-[#ffffff22] rounded-full shadow-md"}>

                                    <img
                                        src={user.pfp ? "https://api.mcauth.net/v1/profile/pfp" : "https://nmsr.jgj52.dev/face/Polokalap?w=72"}
                                        alt={`${ user.display_name }'s pfp`}
                                        className={user.pfp ? "" : "w-16 h-16"}
                                    />

                                </div>

                            </div>

                        </div>

                        <div className={"flex flex-row gap-2 items-center"}>

                            <p className={"text-xl font-semibold"}>{ service.name }</p>

                            <div className={`font-semibold text-sm uppercase pr-1 pl-1 bg-[#${getAccentColor(user)}] rounded-md shadow-md select-none`}>

                                <p>App</p>

                            </div>

                        </div>

                        <div className={"flex flex-col gap-1 items-center select-none"}>

                            <p className={"text-white/70 text-[16px]"}>wants to verify your Minecraft account</p>

                            <div className={"flex flex-row gap-2"}>

                                <p className={"text-white/50 text-sm"}>Signed in as <span className={"text-white/90"}>{ user.name }</span></p>

                                <a href={"/auth"} className={`text-sm text-[#${siteColor}] hover:underline`}>Not you?</a>

                            </div>

                        </div>

                        <div className={"flex flex-col gap-3 w-full p-4 pr-6 pl-6 pt-6 bg-[#2e2e2e] border border-[#ffffff22] rounded-xl"}>

                            <p className={"text-sm font-medium"}>This will allow the developer of { service.name } to:</p>

                            <div className={"flex flex-col gap-3"}>

                                { scopes.map((scope, index) => {

                                    const description = getScopeDescription(scope);

                                    if (!description) return null;

                                    return (

                                        <div
                                            className={"flex flex-row gap-2 items-center"}
                                            key={index}
                                        >

                                            <div
                                                className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                                <GoogleIcon icon={"check"} className={"select-none text-[#1e1e1e] scale-75"}/>

                                            </div>

                                            <p>{ description }</p>

                                        </div>

                                    )

                                })}

                                <div className={"flex flex-row gap-2 items-center opacity-50"}>

                                    <div className={"flex flex-col items-center justify-center w-5 h-5 bg-[#7e7e7e] rounded-full"}>

                                        <GoogleIcon icon={"close"} className={"select-none text-[#1e1e1e] scale-75"} />

                                    </div>

                                    <p>{ randomMessage }</p>

                                </div>

                            </div>

                            <hr className={"border-[#ffffff22]"} />

                            <div className={"flex flex-col gap-1 mt-3"}>

                                <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                    <GoogleIcon icon={"lock"} className={"select-none scale-75"} type={"filled"} />

                                    <p className={"text-[12px] leading-4"}>The developer of { service.name }&#39;s privacy policy and terms of service apply to this application. MCAuth&#39;s <a className={`text-[#${siteColor}] hover:underline`} href={"/docs/terms-of-service"}>Privacy Policy</a> applies to data it receives.</p>

                                </div>

                                <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                    <GoogleIcon icon={"schedule"} className={"select-none scale-75"} type={"filled"} />

                                    <p className={"text-[12px] leading-4"}>Active since { creation }</p>

                                </div>

                                <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                    <GoogleIcon icon={"person"} className={"select-none scale-75"} type={"filled"} />

                                    <p className={"text-[12px] leading-4"}>Used by { prettyNumber(service.used_by) } people</p>

                                </div>

                                <div className={"flex flex-row gap-1 items-center text-white/70"}>

                                    <GoogleIcon icon={"shield"} className={"select-none scale-75"} type={"filled"} />

                                    <p className={"text-[12px] leading-4"}>This service <span className={"font-bold"}>cannot</span> access your Minecraft account.</p>

                                </div>

                            </div>

                        </div>

                        <div className={"flex flex-row gap-2 justify-between w-full mt-3"}>

                            <div
                                className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                                onClick={async () => {

                                    handleCancel();

                                }}
                            >

                                <p className={"text-lg select-none"}>Cancel</p>

                            </div>

                            <div
                                className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                                onClick={async () => {

                                    handleAuthorization();

                                }}
                            >

                                <p className={"text-lg font-semibold select-none"}>Authorize</p>

                            </div>

                        </div>

                    </div>

                    <div className={`absolute flex flex-col gap-2 items-center justify-center w-full pr-6 pl-6 ${page == 3 ? "opacity-100" : "opacity-0 pointer-events-none"} duration-300 transition-opacity`}>

                        <div className={"flex flex-col gap-1 items-center"}>

                            <h1 className={"text-3xl font-semibold"}>{ approved ? "Authorizing..." : "Authorization failed!" }</h1>

                            <p className={"text-white/70"}>{ approved ? `Continuing to ${service.name}.` : `Authorization to ${service.name} failed.` }</p>

                        </div>

                        <GoogleIcon icon={approved ? "check_circle" : "cancel"} className={"select-none scale-400 m-10"} />

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={() => {

                                if (redirectTo) window.location.assign(redirectTo);

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Redirecting in { redirectTimer }...</p>

                        </div>

                    </div>

                </div>

        </>

    )

}