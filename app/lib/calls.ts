import type {Account, ServerResponse, Service, Session} from "./types.ts";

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

export async function resendChangeEmail(email: string, password: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/change/email/resend", {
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
        body: JSON.stringify({ new_color: color }),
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

export async function getToken(): Promise<ServerResponse> {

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

export async function checkToken(body: Record<string, unknown>): Promise<ServerResponse> {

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

export async function set2FAApp(code?: string): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/profile/2fa/app", {
        method: "PATCH",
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

export async function listClients(): Promise<ServerResponse> {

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

export async function readClient(id: string): Promise<ServerResponse> {

    const res = await fetch(`https://api.mcauth.net/v1/client?id=${encodeURIComponent(id)}`, {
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

export async function createClient(body: Record<string, unknown>): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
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

export async function updateClient(body: Record<string, unknown>): Promise<ServerResponse> {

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

export async function updateClientSecret(body: Record<string, unknown>): Promise<ServerResponse> {

    const res = await fetch("https://api.mcauth.net/v1/client", {
        method: "PUT",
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

export async function getService(id: number): Promise<Service | null> {

    if (process.env.NEXT_PUBLIC_PRODUCTION === "false") if (id === 1) return {
        id: 1,
        name: "Sample Service",
        description: "This is a sample description ara ara",
        owner: 1,
        redirect_uris: ["https://mcauth.net/callback"]
    };
    else return null;

    const res = await fetch(`https://api.mcauth.net/v1/client`, {
        method: "GET",
        credentials: "include",
        headers: {
            accept: "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({ id })
    });

    if (!res.ok) return null;

    return await res.json() as Service;

}