"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import toast from "react-hot-toast";
import SavingMenu from "@/components/saving/SavingMenu";
import { useDashboard } from "@/components/context/DashboardContext";
import {deleteClient, getService, getUser, updateClient, updateClientSecret, updateServicePfp} from "@/lib/calls";
import {getAccentColor, getInitials, prettyNumber} from "@/lib/settings";
import { useRouter } from "next/navigation";
import { Service } from "@/lib/types";
import { useEffect, useState } from "react";
import Menu2fa from "@/components/2fa-menu/2fa";
import DeleteServiceMenu from "@/components/dashboard/change-menu/DeleteServiceMenu";
import ServiceNavbar from "@/components/dashboard/services/ServiceNavbar";

export default function ServiceContent({ id }: { id: number }) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();
    const router = useRouter();

    const [service, setService] = useState<Service | null>(null);
    const [saving, setSaving] = useState(false);

    const [pfpFile, setPfpFile] = useState<File | null>(null);
    const [pfpPreview, setPfpPreview] = useState<string | null>(null);
    const [defaultPfp, setDefaultPfp] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [token, setToken] = useState("");
    const [copied, setCopied] = useState(false);

    const [defaultName, setDefaultName] = useState("");
    const [defaultDescription, setDefaultDescription] = useState("");
    const [defaultUrls, setDefaultUrls] = useState([""]);

    const [sudoMenu, setSudoMenu] = useState(false);

    const [page, setPage] = useState(0);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [urls, setUrls] = useState([""]);

    const [addingUrl, setAddingUrl] = useState(false);
    const [addedUrl, setAddedUrl] = useState("");
    const [contentPage, setContentPage] = useState(0);

    useEffect(() => {

        if (!user) return;

        let cancelled = false;

        (async () => {

            try {

                const freshService = await getService(Number(id));

                if (cancelled) return;

                if (!freshService || String(freshService.owner) !== String(user.id)) {

                    router.replace("/dashboard/services");
                    return;

                }

                setService(freshService);

            } catch (err) {

                console.error("Failed to load service", err);
                if (!cancelled) router.replace("/dashboard/services");

            }

        })();

        return () => {

            cancelled = true;

        };

    }, [id, user.id]);

    useEffect(() => {

        if (!service) return;

        /* eslint-disable react-hooks/set-state-in-effect */
        setName(service ? service.name : "");
        setDefaultName(service ? service.name : "");

        setDescription(service ? service.description : "");
        setDefaultDescription(service ? service.description : "");

        setUrls(service ? service.redirect_uris : [""]);
        setDefaultUrls(service ? service.redirect_uris : [""]);

        (async () => {

            try {

                const response = await fetch(
                    `https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(service.id)}`
                );

                if (!response.ok) return;

                const blob = await response.blob();
                setDefaultPfp(URL.createObjectURL(blob));

            } catch (err) {

                console.error("Failed to fetch profile picture:", err);

            }

        })();

        setTopBar(`Edit ${service.name}`);

        const key = `${service.id}_secret_token`;
        const raw = sessionStorage.getItem(key);
        sessionStorage.removeItem(key);

        if (raw) {

            const { value, exp } = JSON.parse(raw);
            setToken(value);

        }

        /* eslint-enable react-hooks/set-state-in-effect */

    }, [service, setTopBar]);

    useEffect(() => {

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSaving(
            name !== defaultName ||
            description !== defaultDescription ||
            urls !== defaultUrls ||
            pfpFile !== null
        );

    }, [name, description, defaultName, defaultDescription, urls, defaultUrls, pfpPreview, defaultPfp]);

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

    const handleReset = () => {

        setName(defaultName || "");
        setDescription(defaultDescription || "");
        setUrls(defaultUrls || [""]);
        setPfpFile(null);
        setPfpPreview(null);

    };

    const handleSave = async () => {

        if (!service) return;

        if (pfpFile) {

            const pfpRequest = await updateServicePfp(service.id, pfpFile);

            if (!pfpRequest.success) {

                toast.error(pfpRequest.error || "Could not update service profile picture.");

            } else {

                toast.success("Profile picture updated successfully!");
                setDefaultPfp(pfpPreview);
                setPfpPreview(null);
                setPfpFile(null);

            }

        }

        const updateRequest = await updateClient({ id: service?.id, name, description, redirect_uris: urls });

        if (!updateRequest.success) {

            toast.error(updateRequest.error || "Could not update service.");

        } else {

            toast.success("Updated successfully!");

            setDefaultName(name);
            setDefaultDescription(description);

        }

    };

    const handleResetSecret = async () => {

        const isSudo = await MFACheck();
        if (!isSudo) return false;

        const resetRequest = await updateClientSecret({ id: service?.id });

        if (!resetRequest.success) {

            toast.error(resetRequest.error || "Client reset failed.");

        } else {

            toast.success("Secret reset successfully!");

            setToken(resetRequest.secret ? resetRequest.secret : "");

        }

    }

    const MFACheck = async (): Promise<boolean> => {

        const currentUser = await getUser();

        if (!currentUser) return false;
        if (!user["2fa"].includes("email")) return true;
        if (!user.email) return false;

        if (currentUser.sudo) return true;

        setSudoMenu(true);

        return false;

    };

    if (!service) return null;

    return (

        <>

            <div className={"relative lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <h1 className={"lg:text-5xl text-4xl font-semibold"}>Service settings</h1>
                <p className={"text-white/70"}>What should we call your creation? What icon should it represent? Tell us here!</p>

                <div className={"relative flex flex-col md:flex-row gap-10 justify-between w-full min-h-100 mt-10"}>

                    <ServiceNavbar service={service} page={contentPage} setPage={setContentPage} />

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

                    <div className={`flex-col md:flex-row gap-10 w-full ${contentPage === 1 ? "opacity-100 flex" : "opacity-0 pointer-events-none hidden"} duration-200 transition-opacity`}>

                        <div className={"flex flex-col gap-3 w-full"}>

                            <div className={"flex flex-col gap-2"}>

                                <div className={"flex flex-col"}>

                                    <p>Secret token</p>

                                    <p className={"text-sm text-white/75"}>This token is used to verify you own the Service, keep it a secret!</p>

                                </div>

                                { token !== "" && <div className={"flex flex-col"}>

                                    <p>Token</p>

                                    <p className={"text-sm text-white/75"}>This is a super secret token, do not share it with anyone!</p>

                                </div> }

                                <div className={"flex flex-row items-center gap-2"}>

                                    { token !== "" && <>

                                        <p className={"font-mono font-semibold"}>{ token }</p>

                                        <div
                                            className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                                            onClick={async () => {

                                                if (copied) return;

                                                await navigator.clipboard.writeText(token);
                                                setCopied(true);
                                                toast.success("Token copied successfully!");

                                                setTimeout(() => {

                                                    setCopied(false);

                                                }, 3000);

                                            }}
                                        >

                                            <p className={"select-none"}>{ !copied ? "Copy" : "Copied" }</p>

                                        </div>

                                        <div
                                            className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                                            onClick={() => {

                                                setToken("");

                                            }}
                                        >

                                            <p className={"select-none"}>Hide</p>

                                        </div>

                                    </> }

                                    { token === "" && <div
                                        className={`flex flex-col items-center justify-center p-2 pt-1 pb-1 w-fit bg-[#${getAccentColor(user)}dd] hover:bg-[#${getAccentColor(user)}] border border-[#ffffff22] rounded-md duration-200 cursor-pointer`}
                                        onClick={async () => {

                                            await handleResetSecret();

                                        }}
                                    >

                                        <p className={"select-none"}>Reset token</p>

                                    </div> }

                                </div>

                            </div>

                            <div className={"flex flex-col gap-2"}>

                                <div className={"flex flex-col"}>

                                    <p>Callbacks</p>

                                    <p className={"text-sm text-white/75"}>Set the callback urls of the service.</p>

                                </div>

                                <div className={"flex flex-row gap-2 items-start p-1 w-full md:min-w-150 md:w-fit overflow-x-scroll h-11 bg-[#1a1a1a] rounded-md shadow-md border border-[#ffffff22]"}>

                                    <div
                                        className={"flex flex-col items-center justify-center h-full pl-1"}
                                        onClick={() => {

                                            setAddingUrl(!addingUrl);

                                        }}
                                    >

                                        <GoogleIcon icon={addingUrl ? "remove" : "add"} className={"select-none text-white/70 hover:text-white duration-200 cursor-pointer"} />

                                    </div>

                                    { addingUrl && <div className={"flex flex-row gap-2 items-center w-fit h-full pr-2 pl-2 bg-[#262626] border border-[#ffffff22] rounded-md shrink-0"}>

                                        <input
                                            type={"text"}
                                            className={"outline-0"}
                                            placeholder={"http://localhost:3000/callback"}
                                            value={addedUrl}
                                            onChange={(e) => { setAddedUrl(e.target.value); }}
                                        />

                                        <div className={"relative flex flex-row items-center w-1"}>

                                            <GoogleIcon
                                                icon={"add"}
                                                className={"absolute -left-2.5 select-none text-white/70 hover:text-white scale-50 duration-200 cursor-pointer"}
                                                onClick={() => {

                                                    setAddingUrl(false);
                                                    setAddedUrl("");
                                                    setUrls([addedUrl, ...urls]);

                                                }}
                                            />

                                        </div>

                                    </div> }

                                    { urls.map((url, index) => (

                                        <div
                                            className={"flex flex-row gap-2 items-center w-fit h-full pr-2 pl-2 bg-[#262626] border border-[#ffffff22] rounded-md shrink-0"}
                                            key={index}
                                        >

                                            <p>{ url }</p>

                                            <div className={"relative flex flex-row items-center w-1"}>

                                                <GoogleIcon
                                                    icon={"close"}
                                                    className={"absolute -left-2.5 select-none text-white/70 hover:text-red-400 scale-50 duration-200 cursor-pointer"}
                                                    onClick={() => {

                                                        setUrls(prev => prev.filter((_, i) => i !== index));

                                                    }}
                                                />

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <DeleteServiceMenu
                user={user}
                setUser={setUser}
                page={page}
                setPage={setPage}
                siteColor={siteColor}
                deleteOpen={deleteOpen}
                setDeleteOpen={setDeleteOpen}
                service={service}
            />

            <SavingMenu
                user={user}
                onReset={() => handleReset()}
                onSave={() => handleSave()}
                saving={saving}
                setSaving={setSaving}
            />

            { sudoMenu && <Menu2fa user={user} setUser={setUser} siteColor={siteColor} onClose={() => {

                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }}
            onSuccess={async () => {

                setTimeout(() => {

                    setSudoMenu(false);

                }, 200);

            }} /> }

        </>

    )

}