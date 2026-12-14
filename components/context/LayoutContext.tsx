"use client";

import { createContext, Dispatch, SetStateAction, useContext } from "react";
import { Account } from "@/lib/types";
import {ReadonlyURLSearchParams} from "next/navigation";

type LayoutProvider = {
    user: Account | null;
    loading: boolean;
    setUser: Dispatch<SetStateAction<Account | null>>;
    siteColor: string;
    setSiteColor: Dispatch<SetStateAction<string>>;
    searchParams: ReadonlyURLSearchParams | null;
};

const layoutContext = createContext<LayoutProvider | null>(null);

export const LayoutProvider = layoutContext.Provider;

export function useLayout() {

    const ctx = useContext(layoutContext);
    if (!ctx) throw new Error("useLayout must be inside <LayoutProvider>");
    return ctx;

}