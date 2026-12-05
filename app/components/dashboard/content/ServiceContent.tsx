"use client"

import { useEffect, useState } from "react";
import { Account, Service } from "@/app/lib/types";
import { getService, requireUser } from "@/app/lib/calls";
import { useRouter } from "next/navigation";
import {getInitials} from "@/app/lib/settings";
import GoogleIcon from "@/app/components/icons/GoogleIcon";
import toast from "react-hot-toast";

export default function ServiceContent({ id }: { id: number }) {

    const router = useRouter();

    const [service, setService] = useState<Service | null>(null);

    const [pfpFile, setPfpFile] = useState<File | null>(null);
    const [pfpPreview, setPfpPreview] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {

        (async () => {

            const freshService = await getService(Number(id));

            if (!freshService) router.replace("/dashboard/services");

            setService(freshService);

        })();

    }, [])

    useEffect(() => {

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setName(service ? service.name : "");

    }, [service]);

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

    if (!service) return null;

    return (

        <>

            <div className={"relative lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <h1 className={"lg:text-5xl text-4xl font-semibold"}>General information</h1>
                <p className={"text-white/70"}>What should we call your creation? What icon should it represent? Tell us here!</p>

                <div className={"flex flex-row gap-10 justify-between w-full mt-10"}>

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

                                pfpPreview === null ? <p className={"font-mono text-4xl select-none"}>{ getInitials(service.name) }</p> :

                                    <img src={pfpPreview} alt={"Service profile picture"} className={"select-none w-full h-full"} />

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

                    <div className={"flex flex-col gap-2 w-full"}>

                        <div className={"flex flex-col gap-1"}>

                            <p>Name</p>

                            <input
                                type={"text"}
                                className={"input border !border-white/10 !active:border-white/30"}
                                placeholder={""}
                                value={name || ""}
                                onChange={(e) => setName(e.target.value)}
                            />

                        </div>

                        <div className={"flex flex-col gap-1"}>

                            <div className={"flex flex-col"}>

                                <p>Description</p>

                                <p className={"text-sm text-white/75"}>Your description will appear on the authentication page.</p>

                            </div>

                            <textarea
                                className={"input border !border-white/10 !active:border-white/30 resize-none min-h-30"}
                                placeholder={""}
                                value={description || ""}
                                onChange={(e) => setDescription(e.target.value)}
                            />

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}