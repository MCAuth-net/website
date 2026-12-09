import GoogleIcon from "@/app/components/icons/GoogleIcon";
import toast from "react-hot-toast";
import {changePassword, deleteAccount, deleteClient, getUser} from "@/app/lib/calls";
import {Account, Service} from "@/app/lib/types";
import { Dispatch, SetStateAction, useState } from "react";
import Menu2fa from "@/app/components/2fa-menu/2fa";
import {useRouter} from "next/navigation";

export default function DeleteServiceMenu(
    {
        user,
        setUser,
        deleteOpen,
        setDeleteOpen,
        page,
        setPage,
        siteColor,
        service
    }:
    {
        user: Account,
        setUser: Dispatch<SetStateAction<Account | null>>,
        deleteOpen: boolean,
        setDeleteOpen: Dispatch<SetStateAction<boolean>>,
        page: number,
        setPage: Dispatch<SetStateAction<number>>,
        siteColor: string,
        service: Service,
    }) {

    const router = useRouter();

    const [sudoMenu, setSudoMenu] = useState(false);

    const performDelete = async () => {

        const deleteRequest = await deleteClient({ id: service?.id });

        if (!deleteRequest.success) {

            toast.error(deleteRequest.error || "Deletion failed.");

        } else {

            toast.success("Service deleted successfully!");

            setTimeout(() => {

                router.push("/dashboard/services");

            }, 2000);

        }

    };

    const deleteHandler = async () => {

        const isSudo = await MFACheck();
        if (!isSudo) return false;

        return performDelete();

    };

    const MFACheck = async (): Promise<boolean> => {

        const currentUser = await getUser();

        if (!currentUser) return false;
        if (!user["2fa"].includes("email")) return true;
        if (!user.email) return false;

        if (currentUser.sudo) return true;

        setSudoMenu(true);

        return false;

    };

    return (

        <>

            <div
                className={`block fixed top-0 left-0 w-screen h-screen bg-black/50 z-100 cursor-pointer ${deleteOpen ? "opacity-100" : "opacity-0 pointer-events-none"} transition-[opacity,h] duration-200 z-101`}
                onClick={() => {

                    setDeleteOpen(false);

                }}
            ></div>

            <div className={
                     `fixed -bottom-300 right-[50%] translate-x-[50%] w-screen h-[85vh] md:bottom-[50%] md:right-[50%] md:translate-[50%] md:w-110 ${page == 0 && "md:h-60"} rounded-t-2xl md:rounded-xl shadow-xl shadow-[#00000033] bg-[#1e1e1e] z-101 ${deleteOpen ? "opacity-100 bottom-0" : "opacity-0 -bottom-300 md:bottom-0 pointer-events-none"} transition-[opacity,bottom] md:transition-[opacity,height] duration-200 border border-[#ffffff22]`
                 }>

                <div
                    className={"hidden md:flex flex-col items-center justify-center absolute top-3 right-3 rounded-full bg-transparent hover:bg-[#2e2e2e] h-10 w-10 duration-200 z-100"}
                    onClick={() => {

                        setDeleteOpen(false);

                    }}
                >

                    <GoogleIcon icon={"close"} className={"text-white/50 scale-125 cursor-pointer select-none"} />

                </div>

                <div className={`absolute ${ page == 0 ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Delete this service</h1>
                        <p className={"text-[17px] font-semibold"}>Are you sure you want to delete this service? <br /> This action is irreversible, so be careful.</p>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#c83030dd] hover:bg-[#c83030] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                await deleteHandler();

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Yes, delete</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setDeleteOpen(false);

                            }}
                        >

                            <p className={"text-lg select-none"}>Go back</p>

                        </div>

                    </div>

                </div>

            </div>

            { sudoMenu && <Menu2fa user={user} setUser={setUser} siteColor={siteColor} onClose={() => {

                setDeleteOpen(true);
                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }}
            onSuccess={async () => {

                setDeleteOpen(true);
                setTimeout(() => {

                    setSudoMenu(false);

                    }, 200);

            }} /> }

        </>

    )

}