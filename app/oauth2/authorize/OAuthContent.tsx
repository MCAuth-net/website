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

        })();

    }, [searchParams]);

    if (!user) {

        return (

            <>

                <LoginForm onSuccess={() => {}} onFail={() => {}} setExternalUser={setUser} />

            </>

        )

    }

    if (!service || !scopes) {

        return (

            <>

                <OAuthError title={service ? scopes ? "" : "Missing Scopes!" : "Missing Client!"} />

            </>

        )

    }

    return (

        <>

            <OAuthMenu user={user} siteColor={siteColor} service={service} scopes={scopes} />

        </>

    )

}