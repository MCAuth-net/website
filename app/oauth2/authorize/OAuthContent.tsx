"use client"

import LoginForm from "@/app/account/auth/LoginForm";
import OAuthError from "@/components/oauth-menu/OAuthError";
import OAuthMenu from "@/components/oauth-menu/OAuthMenu";
import { useLayout } from "@/components/context/LayoutContext";
import { Service } from "@/lib/types";
import { useEffect, useState } from "react";
import { getService } from "@/lib/calls";

export default function OAuthContent() {

    const { user, setUser, loading, siteColor, setSiteColor, searchParams } = useLayout();

    const [service, setService] = useState<Service | null>(null);
    const [scopes, setScopes] = useState<string[] | null>(null);
    const [redirect_uri, setRedirectUri] = useState<string | null>(null);
    const [state, setState] = useState<string | null>(null);
    const [code_challenge, setCodeChallenge] = useState<string | null>(null);

    useEffect(() => {

        (async () => {

            if (!searchParams) return;

            const client = searchParams.get("client");

            if (!client) return;

            const serviceRequest = await getService(Number(client));
            setService(serviceRequest);

            const rawScopes = searchParams.get("scope");

            if (!rawScopes) return;

            setScopes(rawScopes.split(","));

            setRedirectUri(searchParams.get("redirect_uri") || "");
            setState(searchParams.get("state") || "");
            setCodeChallenge(searchParams.get("code_challenge") || "");

        })();

    }, [searchParams]);

    if (!user) {

        return (

            <>

                <LoginForm onSuccess={() => {}} onFail={() => {}} setExternalUser={setUser} />

            </>

        )

    }

    if (!service || !scopes || !redirect_uri || !state || !code_challenge) {

        return (

            <>

                <OAuthError
                    title={
                        !service
                        ? "Missing Client!"
                        : !scopes
                        ? "Missing Scopes!"
                        : !redirect_uri
                        ? "Missing Redirect URI!"
                        : !state
                        ? "Missing State!"
                        : !code_challenge
                        ? "Missing Code Challenge!"
                        : "Missing Parameters!"
                    }
                />

            </>

        )

    }

    if (!service.redirect_uris.includes(redirect_uri)) {

        return (

            <>

                <OAuthError title={"Invalid redirect uri!"} />

            </>

        )

    }

    return (

        <>

            <OAuthMenu user={user} siteColor={siteColor} service={service} scopes={scopes} />

        </>

    )

}