"use client";

import {createContext, Dispatch, SetStateAction, useContext} from "react";
import { Account } from "@/app/lib/types";

type DashboardContextType = {
    user: Account;
    setUser: Dispatch<SetStateAction<Account | null>>;
    siteColor: string;
    setSiteColor: Dispatch<SetStateAction<string>>;
    setTopBar: Dispatch<SetStateAction<string>>;
};

const DashboardContext = createContext<DashboardContextType | null>(null);

export const DashboardProvider = DashboardContext.Provider;

export function useDashboard() {

    const ctx = useContext(DashboardContext);
    if (!ctx) throw new Error("useDashboard must be used inside <DashboardProvider>");
    return ctx;

}