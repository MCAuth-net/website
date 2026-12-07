"use client"

import toast from "react-hot-toast";
import Menu2fa from "@/app/components/2fa-menu/2fa";
import { useState } from "react";
import { getIfUser, login, logout, requireUser } from "@/app/lib/calls";
import { Account } from "@/app/lib/types";
import {useRouter} from "next/navigation";

export default function LoginForm() {

    const router = useRouter();

    const [pending, setPending] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mfaMenu, setMfaMenu] = useState(false);
    const [user, setUser] = useState<Account | null>(null);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {

        event.preventDefault();

        setPending(true);

        const loginRequest = await login(email, password);

        if (loginRequest.sudo) {

            setMfaMenu(true);

        }

        setPending(false);

        if (loginRequest.success) {

            const freshUser = await getIfUser();
            setUser(freshUser);

            toast.success("Logged in successfully!");

            setTimeout(() => {

                if (!freshUser?.pfp && !freshUser?.display_name && !freshUser?.email && !freshUser?.password) {

                    localStorage.setItem(`onboarding_${freshUser?.id}`, "true");

                }

                router.push("/dashboard");

            }, 3000);

        } else {

            if (loginRequest.sudo) {

                const freshUser = await getIfUser();
                setUser(freshUser);

                if (freshUser) {

                    setMfaMenu(true);
                    toast.error("MFA Required!");
                    return;

                }

            }

            toast.error(loginRequest.error || "Invalid username or password");

        }

    };

    const handleClose = async () => {

        const freshUser = await getIfUser();
        setUser(freshUser);

        if (!freshUser || !freshUser.activated) {

            toast.error("Logging out...");
            await logout();

            setTimeout(() => window.location.href = "/auth", 2000);

            return;

        }

        setTimeout(() => window.location.href = "/dashboard", 2000);

    };

    return (

        <>

        <form className={"flex flex-col gap-2 items-center"} onSubmit={handleSubmit}>

            <div className={"flex flex-col"}>

                <p className={"text-lg self-start"}>Username or email</p>

                <input
                    type={"text"}
                    className={"input w-70 text-lg"}
                    name={"email"}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

            </div>

            <div className={"flex flex-col"}>

                <p className={"text-lg self-start"}>Password</p>

                <input
                    type={"password"}
                    className={"input w-70"}
                    name={"password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

            </div>

            <button
                className={"flex flex-row gap-2 justify-center items-center mt-2 button-primary pr-3 pl-3 pt-1 pb-1 !text-white rounded-sm cursor-pointer text-[23px] duration-200"}
                type={"submit"}
                disabled={pending}
            >

                {pending ? "Logging in..." : "Log in"}

            </button>

        </form>

            { mfaMenu && user && <Menu2fa user={user} setUser={setUser} onClose={async () => {

                await handleClose();
                setTimeout(() => {

                    setMfaMenu(false);

                }, 200);

            }}
            onSuccess={async () => {

                await handleClose();
                setTimeout(() => {

                    setMfaMenu(false);

                }, 200);

            }} /> }

        </>

    )

}