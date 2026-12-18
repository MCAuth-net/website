export type Account = {
    id: number;
    email: string | null;
    uuid: string | null;
    name: string | null;
    password: boolean;
    activated: boolean;
    pfp: boolean | null;
    uuids: Record<string, string>;
    "2fa": string[];
    sudo: boolean;
    display_name: string | null;
    color: string;
};

export type ServerResponse = {
    success: boolean;
    error?: string;
    sudo: boolean;
}

export interface Session {
    id: number;
    ip: string;
    browser: string;
    browser_version: string;
    os: string;
    os_version: string;
    device: string;
    current: boolean;
    last_use: number;
    country: string;
}

export type Service = {
    id: number;
    name: string;
    description: string;
    redirect_uris: string[];
    owner: number;
    created: number;
    used_by: number;
    privacy_policy: string | null;
}

export type OAuthTokenResponse = {
    access_token: string;
    token_type: string;
    expires_in: number;
    scope?: string;
};

export type OAuthUserInfo = {
    id: number;
    display_name: string | null;
    uuid?: string;
    name?: string;
    email?: string | null;
};

export type OAuthError = {
    error: string;
    error_description?: string;
};

export type CreateServiceResponse = ServerResponse & {
    id?: number;
    secret?: string;
};
