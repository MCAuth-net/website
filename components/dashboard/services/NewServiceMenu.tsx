import GoogleIcon from "@/components/icons/GoogleIcon";
import toast from "react-hot-toast";
import { Account } from "@/lib/types";
import { Dispatch, SetStateAction, useState } from "react";
import { getAccentColor } from "@/lib/settings";
import {createService, updateServicePfp} from "@/lib/calls";
import { useRouter } from "next/navigation";

export default function NewServiceMenu(
    {
        user,
        setUser,
        newServiceOpen,
        setNewServiceOpen,
        page,
        setPage
    }:
    {
        user: Account,
        setUser: Dispatch<SetStateAction<Account | null>>,
        newServiceOpen: boolean,
        setNewServiceOpen: Dispatch<SetStateAction<boolean>>,
        page: number,
        setPage: Dispatch<SetStateAction<number>>
    }) {

    const router = useRouter();

    const [serviceName, setServiceName] = useState("");
    const [agreement, setAgreement] = useState(false);
    const [pfpFile, setPfpFile] = useState<File | null>(null);
    const [pfpPreview, setPfpPreview] = useState<string | null>(null);

    const isDataEntered =
        serviceName != "" &&
        serviceName.length > 3 &&
        agreement;

    const handlePfpChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {

            toast.error("Please select an image file.");
            return;

        }

        if (file.size > 2 * 1024 * 1024) {

            toast.error("Image must be smaller than 2 MB.");
            return;

        }

        if (pfpPreview) URL.revokeObjectURL(pfpPreview);

        setPfpFile(file);
        setPfpPreview(URL.createObjectURL(file));

        e.target.value = "";

    };

    const handleSave = async () => {

        const createRequest = await createService(serviceName, "");

        if (!createRequest.success) {

            toast.error(createRequest.error || "Couldn't create service.");

        } else {

            toast.success("Service created successfully!");

            if (pfpFile && createRequest.id) {

                const pfpRequest = await updateServicePfp(createRequest.id, pfpFile);

                if (!pfpRequest.success) {

                    toast.error(pfpRequest.error || "Couldn't set profile picture");

                } else {

                    toast.success("Profile picture set successfully!");

                }

            }

            sessionStorage.setItem(`${createRequest.id}_secret_token`, JSON.stringify({ value: `${createRequest.secret}`, exp: Date.now() + 60_000 }));

            setTimeout(() => {

                router.push(`/dashboard/services/${createRequest.id}`);

            }, 2000);

        }

    };

    return (

        <>

            <div
                className={`block fixed top-0 left-0 w-screen h-screen bg-black/50 z-100 cursor-pointer ${newServiceOpen ? "opacity-100" : "opacity-0 pointer-events-none"} transition-[opacity,h] duration-200 z-101`}
                onClick={() => {

                    setNewServiceOpen(false);

                }}
            ></div>

            <div className={
                     `fixed -bottom-300 right-[50%] translate-x-[50%] w-screen h-[85vh] md:bottom-[50%] md:right-[50%] md:translate-[50%] md:w-100 ${page == 0 && "md:h-120"} rounded-t-2xl md:rounded-xl shadow-xl shadow-[#00000033] bg-[#1e1e1e] z-101 ${newServiceOpen ? "opacity-100 bottom-0" : "opacity-0 -bottom-300 md:bottom-0 pointer-events-none"} transition-[opacity,bottom] md:transition-[opacity,height] duration-200 border border-[#ffffff22]`
                 }>

                <div
                    className={"hidden md:flex flex-col items-center justify-center absolute top-3 right-3 rounded-full bg-transparent hover:bg-[#2e2e2e] h-10 w-10 duration-200 z-100"}
                    onClick={() => {

                        setNewServiceOpen(false);

                    }}
                >

                    <GoogleIcon icon={"close"} className={"text-white/50 scale-125 cursor-pointer select-none"} />

                </div>

                <div className={`absolute ${ page == 0 ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Create new service</h1>
                        <p className={"text-[17px] font-semibold"}>A service is used to authenticate users. </p>

                    </div>

                    <div className={"flex flex-col gap-2 items-center md:items-start mt-13 md:mt-1 mb-10 md:mb-3 text-lg md:text-[16px] w-full"}>

                        <div className={"flex flex-col items-center w-full"}>

                            <label
                                className={"relative flex flex-col items-center justify-center w-25 h-25 bg-[#161616] rounded-full shadow-md border border-[#ffffff22] cursor-pointer overflow-hidden"}
                                htmlFor={"service-picture-upload"}
                            >

                                {

                                    pfpPreview ?

                                        <img src={pfpPreview || ""}/>

                                        :

                                        <GoogleIcon icon={"person"} className={"text-white/50 select-none scale-175"} />

                                }

                                <div className={"absolute flex flex-col items-center justify-center w-full h-full bg-black/50 cursor-pointer opacity-0 hover:opacity-100 duration-200"}>

                                    <GoogleIcon icon={"upload"} className={"text-white/75 select-none scale-175"} />

                                </div>

                            </label>

                            <input
                                id={"service-picture-upload"}
                                type={"file"}
                                accept={"image/*"}
                                className={"hidden"}
                                onChange={handlePfpChange}
                            />

                        </div>

                        <div className={"flex flex-col"}>

                            <div className={"flex flex-row gap-2 items-center justify-between"}>

                                <p className={"text-md"}>Service&#39;s name</p>

                            </div>

                            <input
                                type={"text"}
                                className={`input !border-[#ffffff22] !active:border-[#ffffff66] !p-2 !pl-3 !pr-3 !rounded-lg`}
                                value={serviceName || ""}
                                placeholder={"CoolCraft"}
                                onChange={(e) => { setServiceName(e.target.value); }}
                            />

                        </div>

                        <label className={"flex flex-row gap-3 items-center justify-center h-full mt-5"}>

                            <input
                                type={"checkbox"}
                                className={`input !border-[#ffffff22] !active:border-[#ffffff66] !p-2 !pl-3 !pr-3 !rounded-lg scale-125`}
                                checked={agreement}
                                onChange={(e) => { setAgreement(!agreement); }}
                            />

                            <p className={"select-none"}>
                                By clicking Create, you agree to { "the " }
                                <a href={"/docs/developer-tos"} className={`text-[#${getAccentColor(user)}dd] hover:text-[#${getAccentColor(user)}] hover:underline duration-200`}>MCAuth Developer Terms of Service</a>
                                { " and " }
                                <a href={"/docs/developer-policy"} className={`text-[#${getAccentColor(user)}dd] hover:text-[#${getAccentColor(user)}] hover:underline duration-200`}>Developer Policy</a>.
                            </p>

                        </label>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setNewServiceOpen(false);

                            }}
                        >

                            <p className={"text-lg select-none"}>Close</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center ${isDataEntered ? `bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] cursor-pointer` : "bg-[#262626] cursor-not-allowed"} border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                if (!isDataEntered) return;

                                await handleSave();

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Create</p>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}