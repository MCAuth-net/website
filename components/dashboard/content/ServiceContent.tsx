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
import ServiceOAuthMenu from "@/components/dashboard/services/ServiceOAuthMenu";
import ServiceGeneralMenu from "@/components/dashboard/services/ServiceGeneralMenu";

const URL_REGEX = /https?:\/\/(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}(?::\d{2,5})?(?:[\/?#][^\s]*)?/;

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
    const [privacyPolicy, setPrivacyPolicy] = useState<string | null>(null);

    const [token, setToken] = useState("");

    const [defaultName, setDefaultName] = useState("");
    const [defaultDescription, setDefaultDescription] = useState("");
    const [defaultUrls, setDefaultUrls] = useState([""]);
    const [defaultPrivacyPolicy, setDefaultPrivacyPolicy] = useState<string | null>();

    const [sudoMenu, setSudoMenu] = useState(false);

    const [page, setPage] = useState(0);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [urls, setUrls] = useState([""]);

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

        setPrivacyPolicy(service.privacy_policy);
        setDefaultPrivacyPolicy(service.privacy_policy);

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

        const urlsChanged =
            urls.length !== defaultUrls.length ||
            urls.some((u, i) => u !== defaultUrls[i]);

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSaving(
            name !== defaultName ||
            description !== defaultDescription ||
            urlsChanged ||
            pfpFile !== null ||
            defaultPrivacyPolicy !== privacyPolicy && URL_REGEX.test(privacyPolicy || "")
        );

    }, [name, description, defaultName, defaultDescription, urls, defaultUrls, pfpPreview, defaultPfp, pfpFile, defaultPrivacyPolicy, privacyPolicy]);

    const MFACheck = async (): Promise<boolean> => {

        const currentUser = await getUser();

        if (!currentUser) return false;
        if (!user["2fa"].includes("email")) return true;
        if (!user.email) return false;

        if (currentUser.sudo) return true;

        setSudoMenu(true);

        return false;

    };

    const handleReset = () => {

        setName(defaultName || "");
        setDescription(defaultDescription || "");
        setUrls(defaultUrls || [""]);
        setPrivacyPolicy(defaultPrivacyPolicy || "");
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

        const updateRequest = await updateClient({ id: service?.id, name, description, privacy_policy: privacyPolicy, redirect_uris: urls });

        if (!updateRequest.success) {

            toast.error(updateRequest.error || "Could not update service.");

        } else {

            toast.success("Updated successfully!");

            setDefaultName(name);
            setDefaultPrivacyPolicy(privacyPolicy);
            setDefaultDescription(description);

        }

    };

    if (!service) return null;

    return (

        <>

            <div className={"relative lg:p-8 p-4 pr-5 pl-5 mt-6"}>

                <h1 className={"lg:text-5xl text-4xl font-semibold"}>Service settings</h1>
                <p className={"text-white/70"}>What should we call your creation? What icon should it represent? Tell us here!</p>

                <div className={"relative flex flex-col md:flex-row gap-10 justify-between w-full min-h-100 mt-10"}>

                    <ServiceNavbar service={service} page={contentPage} setPage={setContentPage} />

                    <ServiceGeneralMenu
                        service={service}
                        contentPage={contentPage}
                        deleteOpen={deleteOpen}
                        setDeleteOpen={setDeleteOpen}
                        defaultName={defaultName}
                        defaultPfp={defaultPfp}
                        description={description}
                        name={name}
                        pfpFile={pfpFile}
                        pfpPreview={pfpPreview}
                        setDefaultName={setDefaultName}
                        setDescription={setDescription}
                        setName={setName}
                        setPfpFile={setPfpFile}
                        setPfpPreview={setPfpPreview}
                        MFACheck={MFACheck}
                    />

                    <ServiceOAuthMenu
                        service={service}
                        contentPage={contentPage}
                        token={token}
                        setToken={setToken}
                        urls={urls}
                        setUrls={setUrls}
                        privacyPolicy={privacyPolicy}
                        setPrivacyPolicy={setPrivacyPolicy}
                        MFACheck={MFACheck}
                    />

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