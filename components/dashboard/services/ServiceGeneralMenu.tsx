"use client"

import {getAccentColor, getInitials, prettyNumber} from "@/lib/settings";
import { useDashboard } from "@/components/context/DashboardContext";
import {Dispatch, SetStateAction, useEffect, useRef, useState} from "react";
import toast from "react-hot-toast";
import {getUser, updateClientSecret} from "@/lib/calls";
import GoogleIcon from "@/components/icons/GoogleIcon";
import {Service} from "@/lib/types";
import {useRouter} from "next/navigation";

export default function ServiceGeneralMenu(
    {
        service,
        contentPage,
        pfpFile,
        setPfpFile,
        pfpPreview,
        setPfpPreview,
        defaultPfp,
        name,
        setName,
        defaultName,
        setDefaultName,
        description,
        setDescription,
        deleteOpen,
        setDeleteOpen,
        MFACheck
    }:
    {
        service: Service,
        contentPage: number,
        pfpFile: File | null,
        setPfpFile: Dispatch<SetStateAction<File | null>>,
        pfpPreview: string | null,
        setPfpPreview: Dispatch<SetStateAction<string | null>>,
        defaultPfp: string | null,
        name: string,
        setName: Dispatch<SetStateAction<string>>,
        defaultName: string,
        setDefaultName: Dispatch<SetStateAction<string>>,
        description: string,
        setDescription: Dispatch<SetStateAction<string>>,
        deleteOpen: boolean,
        setDeleteOpen: Dispatch<SetStateAction<boolean>>,
        MFACheck: () => Promise<boolean>
    }
    ) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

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

    return (

        <div className={`flex-col md:flex-row gap-10 w-full ${contentPage === 0 ? "opacity-100 flex" : "opacity-0 pointer-events-none hidden"} duration-200 transition-opacity`}>

            <div className={"flex flex-col gap-1"}>

                <p>Service icon</p>

                <input
                    id={"service-picture-upload"}
                    type={"file"}
                    accept={"image/*"}
                    className={"hidden"}
                    onChange={handlePfpChange}
                />

                <label
                    className={"relative flex flex-col items-center justify-center w-40 h-40 bg-[#1e1e1e] border border-[#ffffff22] rounded-md shadow-md overflow-hidden"}
                    htmlFor={"service-picture-upload"}
                >

                    {

                        pfpPreview || defaultPfp ?
                            <img
                                src={pfpPreview || defaultPfp || ""}
                                alt={"Service profile picture"}
                                className={"select-none w-full h-full object-cover"}
                            />
                            :
                            <p className="font-mono text-4xl select-none">{getInitials(name)}</p>

                    }

                    <div className={"absolute flex flex-col items-center justify-center w-full h-full bg-black/50 cursor-pointer opacity-0 hover:opacity-100 duration-200"}>

                        <GoogleIcon icon={"upload"} className={"select-none scale-300 text-white/75"} />

                    </div>

                </label>

                <div className={"text-[12px] text-white/50"}>

                    <p><span className={"font-semibold"}>File Types:</span> PNG, JPG, WEBP</p>
                    <p><span className={"font-semibold"}>Max Size:</span> 2MB</p>

                </div>

            </div>

            <div className={"flex flex-col gap-3 w-full"}>

                <div className={"flex flex-col gap-2"}>

                    <p>Name</p>

                    <input
                        type={"text"}
                        className={"input border !border-white/10 !active:border-white/30"}
                        placeholder={""}
                        value={name || ""}
                        onChange={(e) => setName(e.target.value)}
                    />

                </div>

                <div className={"flex flex-col gap-2"}>

                    <div className={"flex flex-col"}>

                        <p>Description (maximum 400 characters)</p>

                        <p className={"text-sm text-white/75"}>Your description will appear on the authentication page.</p>

                    </div>

                    <textarea
                        className={"input border !border-white/10 !active:border-white/30 resize-none min-h-30"}
                        placeholder={""}
                        value={description || ""}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                </div>

                <div className={"flex flex-col gap-2"}>

                    <div className={"flex flex-col"}>

                        <p>Authorization count</p>

                        <p className={"text-sm text-white/75"}>The number of users who authenticated to this service.</p>

                    </div>

                    <p className={"flex flex-row gap-1 items-center mt-1"}><GoogleIcon icon={"person"} className={"select-none text-white/70"} /> { prettyNumber(service.used_by) } Individual Users</p>

                </div>

                <div
                    className={"absolute -bottom-10 right-10 flex flex-row gap-2 p-2 bg-[#c83030dd] hover:bg-[#c83030] border border-[#ffffff22] rounded-md shadow-md duration-200 cursor-pointer select-none"}
                    onClick={() => {

                        setDeleteOpen(true);

                    }}
                >

                    <GoogleIcon icon={"delete"} />

                    <p>Delete Service</p>

                </div>

            </div>

        </div>

    )

}