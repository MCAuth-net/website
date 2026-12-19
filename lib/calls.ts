import type {
    Account, CreateServiceResponse,
    OAuthError,
    OAuthTokenResponse,
    OAuthUserInfo,
    ServerResponse,
    Service,
    Session
} from "./types.ts";

export type TokenResponse = {
    token: string;
    mnemonic: string;
};

export type TokenCheckResponse = {
    uuid: string;
    name: string;
};

export const requireUser = async () => {

    const user = await getUser();

    if (!user || !user.activated) location.href = "/auth";

    return user;

}

export const getIfUser = async () => {

    const user = await getUser();

    return user;

}

export const requireNoUser = async () => {

    const user = await getUser();

    if (user && user.activated) location.href = "/dashboard";

}

export async function getUser(): Promise<Account | null> {

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") return {
        display_name: "Cicus",
        email: "Polokalap@proton.me",
        id: 1,
        name: "Polokalap",
        password: true,
        activated: true,
        pfp: false,
        uuid: "5248a0e1-a069-45e9-9885-215d88334438",
        uuids: {
            uuid: "5248a0e1-a069-45e9-9885-215d88334438",
            name: "Polokalap"
        },
        "2fa": [
            "email"
        ],
        sudo: true,
        color: "violet",
    };

    const res = await fetch(`https://api.mcauth.net/v1/profile/me`, {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        cache: "no-store",
    });

    if (!res.ok) return null;

    return await res.json() as Account;

}

export async function logout(): Promise<boolean> {

    const res = await fetch(`https://api.mcauth.net/v1/auth`, {
        method: "DELETE",
        credentials: "include",
    });

    return res.ok;

}

export async function login(username: string, password: string): Promise<ServerResponse> {

    const emailCheck = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

    let name = null;
    let email = null;

    if (emailCheck.test(username)) {

        email = username;

    } else {

        name = username;

    }

    const res = await fetch("https://api.mcauth.net/v1/auth", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ name, email, password }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changeEmail(email: string, password: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/email", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ new_email: email, password }),
    });

    try {
        return await res.json();
    } catch {
        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };
    }

}

export async function resendChangeEmail(): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/email/resend", {
        method: "POST",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    try {
        return await res.json();
    } catch {
        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };
    }

}

export async function confirmEmail(code: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/email/confirm", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ code }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changePassword(old_password: string, new_password: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/password", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ old_password, new_password }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changeColor(color: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/color", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ new_color: color.toLowerCase() === "grey" ? "gray" : color.toLowerCase() }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changeName(name: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/name", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ new_name: name }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changePrimaryUUID(uuid: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/uuid", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ primary_uuid: uuid }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function changePfp(file: File): Promise<ServerResponse> {

    const form = new FormData()
    form.append("pfp", file)

    const res = await fetch("https://api.mcauth.net/v1/profile/change/pfp", {
        method: "POST",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        body: form,
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function updateServicePfp(id: number, file: File): Promise<ServerResponse> {

    const form = new FormData()
    form.append("id", `${id}`);
    form.append("pfp", file)

    const res = await fetch("https://api.mcauth.net/v1/client/pfp/update", {
        method: "POST",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        body: form,
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function getToken(): Promise<TokenResponse | ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/token", {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function checkToken(body: { token: string }): Promise<TokenCheckResponse | ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/token/check", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify(body),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function getPfp(): Promise<Blob | null> {

    const res = await fetch("https://api.mcauth.net/v1/profile/pfp", {
        method: "GET",
        credentials: "include",
    });

    if (!res.ok) return null;

    return await res.blob();

}

export async function getServicePfp(id: number): Promise<Blob | null> {

    const res = await fetch(`https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(id)}`, {
        method: "GET",
        credentials: "include",
    });

    if (!res.ok) return null;

    return await res.blob();

}

export async function deleteAccount(): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile", {
        method: "DELETE",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function change2FAMethods(body: string[]): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/2fa_methods", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ methods: body }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function set2FAApp(): Promise<string | ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/app", {
        method: "PATCH",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    const text = await res.text();

    if (res.ok) return text;

    try {

        return JSON.parse(text) as ServerResponse;

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function remove2FAApp(): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/app", {
        method: "DELETE",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function auth2FAApp(code: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/app", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ code }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function auth2FAEmailStart(): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/email/start", {
        method: "POST",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    if (!res.ok) return {
        success: false,
        error: res.statusText,
        sudo: false
    }

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function auth2FAEmailEnd(code: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/email/end", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ code }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function listClients(): Promise<Service[] | ServerResponse> {

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") return [
        {
            id: 1,
            name: "Sample Service",
            description: "This is a sample description ara ara",
            owner: 1,
            redirect_uris: ["https://mcauth.net/callback"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy"
        },
        {
            id: 2,
            name: "Cool Minecraft Network",
            description: "Single sign-on for the forums and the web store",
            owner: 1,
            redirect_uris: ["https://forums.coolmc.net/auth/callback", "https://store.coolmc.net/callback"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy"
        },
        {
            id: 3,
            name: "Realm Dashboard",
            description: "Manage your realm from the browser",
            owner: 1,
            redirect_uris: ["http://localhost:3000/callback"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null
        },
        {
            id: 4,
            name: "Speedrun Leaderboard",
            description: "Verified Minecraft usernames for submitted runs",
            owner: 1,
            redirect_uris: ["https://speedrun.example.com/oauth/mcauth"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null
        },
        {
            id: 5,
            name: "Unfinished Bot",
            description: "",
            owner: 1,
            redirect_uris: [],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null
        }
    ];

    const res = await fetch("https://api.mcauth.net/v1/clients", {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export type AuthorizedClient = {
    id: number;
    name: string;
    description: string;
    authorized_at: number;
    created: string;
    used_by: number;
    privacy_policy: string | null;
    scopes: string[];
};

export async function listAuthorizedClients(): Promise<AuthorizedClient[] | ServerResponse> {

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") return [
        {
            id: 1,
            name: "Sample Service",
            description: "This is a sample description ara ara",
            authorized_at: Date.now() - 1000 * 60 * 2,
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy",
            scopes: ["email"]
        },
        {
            id: 2,
            name: "Cool Minecraft Network",
            description: "Single sign-on for the forums and the web store",
            authorized_at: Date.now() - 1000 * 60 * 2,
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy",
            scopes: ["email", "ipinfo"]
        },
        {
            id: 3,
            name: "Realm Dashboard",
            description: "Manage your realm from the browser",
            authorized_at: Date.now() - 1000 * 60 * 2,
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            scopes: ["email", "ipinfo", "alts"]
        },
        {
            id: 4,
            name: "Speedrun Leaderboard",
            description: "Verified Minecraft usernames for submitted runs",
            authorized_at: Date.now() - 1000 * 60 * 2,
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            scopes: ["email"]
        },
        {
            id: 5,
            name: "Unfinished Bot",
            description: "",
            authorized_at: Date.now() - 1000 * 60 * 2,
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            scopes: ["email"]
        }
    ];

    const res = await fetch("https://api.mcauth.net/v1/clients/authorized", {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        cache: "no-store",
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function reportClient(id: number, reason: number): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/clients/report", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ id, reason }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function deauthorizeClient(id: number): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/clients/authorized", {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ id }),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export type ServiceDetails = Service & {
    authorized_at: number;
    scopes: string[];
};

export async function readClient(id: string): Promise<ServiceDetails | ServerResponse> {

    const res = await fetch(`https://api.mcauth.net/v1/client/info?id=${encodeURIComponent(id)}`, {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        cache: "no-store",
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function createService(name: string, description: string = "", privacyPolicy: string = ""): Promise<CreateServiceResponse> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ name, description, privacy_policy: privacyPolicy }),
    });

    try {

        const data = await res.json();

        if (res.ok) return { ...data, success: true, error: "", sudo: false };

        return data;

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export type UpdateClientBody = {
    id: number;
    name?: string;
    description?: string;
    redirect_uris?: string[];
    privacy_policy?: string | null;
};

export async function updateClient(body: UpdateClientBody): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
        method: "PATCH",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify(body),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function deleteClient(body: Record<string, unknown>): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify(body),
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function updateClientSecret(body: Record<string, unknown>): Promise<ServerResponse & { secret?: string }> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify(body),
    });

    const text = await res.text();

    if (res.ok) return {
        success: true,
        error: "",
        sudo: false,
        secret: text,
    };

    try {

        return JSON.parse(text);

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function getSessions(): Promise<Session[] | ServerResponse> {

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") return [
        {
            id: 22,
            ip: "192.168.1.14",
            browser: "Firefox",
            browser_version: "159.0",
            os: "Linux",
            os_version: "",
            device: "",
            current: false,
            last_use: Date.now() - 1000 * 60 * 2,
            country: "DE"
        },
        {
            id: 23,
            ip: "84.23.117.9",
            browser: "Chrome",
            browser_version: "131.0",
            os: "Windows",
            os_version: "11",
            device: "",
            current: false,
            last_use: Date.now() - 1000 * 60 * 45,
            country: "ES"
        },
        {
            id: 24,
            ip: "203.0.113.57",
            browser: "Safari",
            browser_version: "18.2",
            os: "iOS",
            os_version: "18.2",
            device: "iPhone",
            current: false,
            last_use: Date.now() - 1000 * 60 * 60 * 6,
            country: "US"
        },
        {
            id: 25,
            ip: "198.51.100.3",
            browser: "Edge",
            browser_version: "131.0",
            os: "macOS",
            os_version: "14.6",
            device: "MacBook Pro",
            current: false,
            last_use: Date.now() - 1000 * 60 * 60 * 24 * 2,
            country: "GB"
        },
        {
            id: 26,
            ip: "10.0.0.42",
            browser: "Chrome",
            browser_version: "130.0",
            os: "Android",
            os_version: "15",
            device: "Pixel 9a",
            current: true,
            last_use: Date.now() - 1000 * 60 * 60 * 24 * 9,
            country: "FR"
        }
    ];

    const res = await fetch("https://api.mcauth.net/v1/profile/sessions", {
        method: "GET",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        }
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function deleteSession(id: number): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/sessions", {
        method: "DELETE",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            accept: "application/json",
        },
        body: JSON.stringify({ id })
    });

    try {

        return await res.json();

    } catch {

        return {
            success: false,
            error: res.statusText,
            sudo: false,
        };

    }

}

export async function getCountry(): Promise<string | null> {

    try {

        const res = await fetch("https://api.country.is/");

        if (!res.ok) return null;

        const data: { ip: string; country: string } = await res.json();

        return getCountryName(data.country) || "";

    } catch {

        return null;

    }

}

export function getCountryName(code: string, locale: string = "en"): string | undefined {

    try {

        const displayNames = new Intl.DisplayNames([locale], { type: "region" });
        return displayNames.of(code.toUpperCase());

    } catch {

        return undefined;

    }

}


export async function getService(id: number): Promise<ServiceDetails | null> {

    const services: ServiceDetails[] = [

        {
            id: 1,
            name: "Sample Service",
            description: "This is a sample description ara ara",
            owner: 1,
            redirect_uris: ["https://mcauth.net/callback"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy",
            authorized_at: Date.now() - 1000 * 60 * 2,
            scopes: ["email"],
        },
        {
            id: 2,
            name: "Cool Minecraft Network",
            description: "Single sign-on for the forums and the web store",
            owner: 1,
            redirect_uris: [
                "https://forums.coolmc.net/auth/callback",
                "https://store.coolmc.net/callback",
            ],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: "https://mcauth.net/privacy-policy",
            authorized_at: Date.now() - 1000 * 60 * 2,
            scopes: ["email", "ipinfo"],
        },
        {
            id: 3,
            name: "Realm Dashboard",
            description: "Manage your realm from the browser",
            owner: 1,
            redirect_uris: ["http://localhost:3000/callback"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            authorized_at: Date.now() - 1000 * 60 * 2,
            scopes: ["email", "ipinfo", "alts"],
        },
        {
            id: 4,
            name: "Speedrun Leaderboard",
            description: "Verified Minecraft usernames for submitted runs",
            owner: 1,
            redirect_uris: ["https://speedrun.example.com/oauth/mcauth"],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            authorized_at: Date.now() - 1000 * 60 * 2,
            scopes: ["email"],
        },
        {
            id: 5,
            name: "Unfinished Bot",
            description: "",
            owner: 1,
            redirect_uris: [],
            created: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
            used_by: 4000,
            privacy_policy: null,
            authorized_at: Date.now() - 1000 * 60 * 2,
            scopes: ["email"],
        },

    ];

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") {
        return services.find(service => service.id === id) ?? null;
    }

    const res = await fetch(`https://api.mcauth.net/v1/client/info?id=${encodeURIComponent(id)}`, {
        method: "GET",
        credentials: "include",
        headers: {
            Accept: "application/json",
        },
        cache: "no-store"
    });

    if (!res.ok) return null;

    return await res.json();

}

const base64Url = (bytes: Uint8Array): string =>
    btoa(String.fromCharCode(...Array.from(bytes)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

export function generateCodeVerifier(): string {

    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);

    return base64Url(bytes);

}

export async function generateCodeChallenge(verifier: string): Promise<string> {

    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));

    return base64Url(new Uint8Array(digest));

}

export function generateOAuthState(): string {

    const bytes = new Uint8Array(32);

    crypto.getRandomValues(bytes);

    return base64Url(bytes);

}

export async function getOAuth2AuthorizeUrl(params: {
    client_id: string | number;
    redirect_uri: string;
    code_verifier: string;
    state: string;
    scope?: string;
}): Promise<string> {

    const query = new URLSearchParams({
        client_id: String(params.client_id),
        response_type: "code",
        redirect_uri: params.redirect_uri,
        code_challenge: await generateCodeChallenge(params.code_verifier),
        code_challenge_method: "S256",
    });

    if (params.scope) query.set("scope", params.scope.replace(/,/g, " "));
    query.set("state", params.state);

    return `https://api.mcauth.net/v1/oauth2/authorize?${query.toString()}`;

}

export async function exchangeOAuth2Code(params: {
    client_id: string | number;
    client_secret: string;
    code: string;
    redirect_uri: string;
    code_verifier: string;
}): Promise<OAuthTokenResponse | OAuthError> {

    const res = await fetch("https://api.mcauth.net/v1/oauth2/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            accept: "application/json",
        },
        body: new URLSearchParams({
            grant_type: "authorization_code",
            client_id: String(params.client_id),
            client_secret: params.client_secret,
            code: params.code,
            redirect_uri: params.redirect_uri,
            code_verifier: params.code_verifier,
        }).toString(),
    });

    try {

        return await res.json();

    } catch {

        return {
            error: "server_error",
            error_description: res.statusText,
        };

    }

}

export async function getOAuth2UserInfo(accessToken: string): Promise<OAuthUserInfo | OAuthError> {

    const res = await fetch("https://api.mcauth.net/v1/oauth2/userinfo", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`,
            accept: "application/json",
        },
        cache: "no-store",
    });

    try {

        return await res.json();

    } catch {

        return {
            error: "server_error",
            error_description: res.statusText,
        };

    }

}