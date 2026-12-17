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
    const [response_type, setResponseType] = useState<string | null>(null);
    const [code_challenge_method, setCodeChallengeMethod] = useState<string | null>(null);

    useEffect(() => {

        (async () => {

            if (!searchParams) return;

            const client = searchParams.get("client_id") ?? searchParams.get("client");

            if (!client) return;

            const serviceRequest = await getService(Number(client));
            setService(serviceRequest);

            const rawScopes = searchParams.get("scope");

            if (!rawScopes) return;

            setScopes(rawScopes.split(/[\s,]+/).filter(Boolean));

            setRedirectUri(searchParams.get("redirect_uri") || "");
            setState(searchParams.get("state") || "");
            setCodeChallenge(searchParams.get("code_challenge") || "");
            setResponseType(searchParams.get("response_type") || "");
            setCodeChallengeMethod(searchParams.get("code_challenge_method") || "");

        })();

    }, [searchParams]);

    if (!user) {

        return (

            <>

                <LoginForm onSuccess={() => {}} onFail={() => {}} setExternalUser={setUser} />

            </>

        )

    }

    if (!service) {

        return <OAuthError title="Missing Client!" />;

    }

    if (!scopes) {

        return <OAuthError title="Missing Scopes!" />;

    }

    if (!redirect_uri) {

        return <OAuthError title="Missing Redirect URI!" />;

    }

    if (!state) {

        return <OAuthError title="Missing State!" />;

    }

    if (!code_challenge) {

        return <OAuthError title="Missing Code Challenge!" />;

    }

    if (!code_challenge_method) {

        return <OAuthError title="Missing Code Challenge Method!" />;

    }

    if (code_challenge_method !== "S256") {

        return <OAuthError title="Invalid Code Challenge Method!" />;

    }

    if (!response_type) {

        return <OAuthError title="Missing Response Type!" />;

    }

    if (response_type !== "code") {

        return <OAuthError title="Unsupported Response Type!" />;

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

            <OAuthMenu
                user={user}
                siteColor={siteColor}
                service={service}
                scopes={scopes}
                redirectUri={redirect_uri}
                state={state}
                codeChallenge={code_challenge}
                responseType={response_type}
                codeChallengeMethod={code_challenge_method}
            />

        </>

    )

}