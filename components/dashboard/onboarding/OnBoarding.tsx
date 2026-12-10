import GoogleIcon from "@/components/icons/GoogleIcon";
import { Account } from "@/lib/types";
import {Dispatch, SetStateAction, useState} from "react";
import {getAccentColor, getColorName} from "@/lib/settings";
import {allowedDisplayValues} from "next/dist/compiled/@next/font/dist/constants";
import toast from "react-hot-toast";
import {changeColor, changeName, changePfp, getIfUser} from "@/lib/calls";
import ChangeEmailMenu from "@/components/dashboard/change-menu/ChangeEmailMenu";
import ChangePasswordMenu from "@/components/dashboard/change-menu/ChangePasswordMenu";

export default function OnBoarding({ user, setUser, siteColor, setSiteColor }: { user: Account, setUser: Dispatch<SetStateAction<Account | null>>, siteColor: string, setSiteColor: Dispatch<SetStateAction<string>> }) {

    const [open, setOpen] = useState(true);
    const [page, setPage] = useState(0);

    const [displayName, setDisplayName] = useState(user.display_name || "");

    const [pfpFile, setPfpFile] = useState<File | null>(null);
    const [pfpPreview, setPfpPreview] = useState<string | null>(null);

    const [defaultColor, setDefaultColor] = useState(getAccentColor(user));
    const [selected, setSelected] = useState(getAccentColor(user));

    const [defaultEmail, setDefaultEmail] = useState(user.email);
    const [email, setEmail] = useState(defaultEmail);
    const [editingEmail, setEditingEmail] = useState(false);
    const [emailPassword, setEmailPassword] = useState("");
    const [emailPage, setEmailPage] = useState(0);

    const [editingPassword, setEditingPassword] = useState(false);
    const [passwordPage, setPasswordPage] = useState(0);

    const split = defaultEmail ? defaultEmail.split("@") : null;

    // if (process.env.NEXT_PUBLIC_PRODUCTION === "true") return null;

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

    const handlePageOne = async () => {

        if (displayName !== "" && displayName !== user.display_name) {

            const displayNameChange = await changeName(displayName);

            if (!displayNameChange.success) {

                setPage(1);
                toast.error(displayNameChange.error || "Error changing display name.");
                return;

            }

        }

        if (pfpFile !== null) {

            const pfpChange = await changePfp(pfpFile);
            if (!pfpChange.success) {

                toast.error(pfpChange.error || "Internal server error");
                return;

            }

        }

        setUser(await getIfUser());
        setPage(2);

    }

    const handlePageTwo = async () => {

        if (selected !== defaultColor) {

            const displayNameChange = await changeColor(getColorName(selected));

            if (!displayNameChange.success) {

                setPage(2);
                toast.error(displayNameChange.error || "Error changing website color.");
                return;

            }

            setDefaultColor(selected);

        }

        setPage(3);

    }

    const colors = [
        { name: "Green", value: "3c8527" },
        { name: "Blue", value: "3c5ccc" },
        { name: "Teal", value: "1f9c8f" },
        { name: "Violet", value: "7a3cc8" },
        { name: "Pink", value: "e05c9c" },
        { name: "Yellow", value: "f0c020" },
        { name: "Red", value: "c83030" },
        { name: "Grey", value: "8a8a8a" },
    ];

    return (

        <>

            <div
                className={`block fixed top-0 left-0 w-screen h-screen bg-black/50 z-100 cursor-pointer ${open ? "opacity-100" : "opacity-0 pointer-events-none"} transition-[opacity,h] duration-200 z-101`}
                onClick={() => {

                    localStorage.setItem(`onboarding_done_${user.id}`, "true");
                    setOpen(false);

                }}
            ></div>

            <div className={
                     `fixed -bottom-300 right-[50%] translate-x-[50%] w-screen h-[85vh] md:bottom-[50%] md:right-[50%] md:translate-[50%] md:w-110 ${page == 0 ? "md:h-60" : page == 1 ? "md:h-100" : page == 2 ? "md:h-80" : page == 3 ? "md:h-80" : page == 4 ? "md:h-60" : "md:h-100"} rounded-t-2xl md:rounded-xl shadow-xl shadow-[#00000033] bg-[#1e1e1e] z-101 ${open ? "opacity-100 bottom-0" : "opacity-0 -bottom-300 md:bottom-0 pointer-events-none"} transition-[opacity,bottom] md:transition-[opacity,height] duration-200 border border-[#ffffff22]`
                 }>

                <div
                    className={"hidden md:flex flex-col items-center justify-center absolute top-3 right-3 rounded-full bg-transparent hover:bg-[#2e2e2e] h-10 w-10 duration-200 z-100"}
                    onClick={() => {

                        localStorage.setItem(`onboarding_done_${user.id}`, "true");
                        setOpen(false);

                    }}
                >

                    <GoogleIcon icon={"close"} className={"text-white/50 scale-125 cursor-pointer select-none"} />

                </div>

                <div className={`absolute ${ page == 0 ? "opacity-100" : "opacity-0 pointer-events-none select-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Set up your account!</h1>
                        <p className={"text-[17px] font-semibold"}>You&#39;re a few steps away from being done! <br /> Psst... You can get back to this, and do it later.</p>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                localStorage.setItem(`onboarding_done_${user.id}`, "true");
                                setOpen(false);

                            }}
                        >

                            <p className={"text-lg select-none"}>Later</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={() => {

                                setPage(1);

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Next</p>

                        </div>

                    </div>

                </div>

                <div className={`absolute ${ page == 1 ? "opacity-100" : "opacity-0 pointer-events-none select-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300 overflow-hidden`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Let&#39;s set up your profile</h1>
                        <p className={"text-[17px] font-semibold"}>Set your profile picture, display name etc. <br /> You can always change these in the Settings.</p>

                    </div>

                    <div className={"flex flex-col gap-2 items-center md:items-start mt-13 md:mt-1 mb-10 md:mb-3 text-lg md:text-[16px] w-full"}>

                        <div className={"flex flex-col gap-1 items-start"}>

                            <div className={"flex flex-row gap-2"}>

                                <div className={"relative cursor-pointer h-min"}>

                                    <label
                                        className={"cursor-pointer"}
                                        htmlFor={"profile-picture-upload"}
                                    >

                                        <img
                                            src={pfpPreview || (user.pfp ? "https://api.mcauth.net/v1/profile/pfp" : `https://nmsr.jgj52.dev/face/${user.uuid}?w=96`)}
                                            alt={"Profile picture"}
                                            className={"bg-[#1e1e1e] min-w-24 max-h-24 object-cover"}
                                        />

                                        <div className={"absolute bottom-0 right-0 flex flex-col items-center justify-center p-0.5 bg-[#1a1a1a]"}>

                                            <GoogleIcon icon={"edit"} className={"scale-80 select-none"} />

                                        </div>

                                    </label>

                                </div>

                                <div className={"flex flex-col gap-1 p-0 md:p-3"}>

                                    <p className={"font-semibold text-sm"}>Profile Picture</p>
                                    <p className={"text-sm text-white/70"}>Click the image to set your new avatar</p>

                                    <label
                                        htmlFor={"profile-picture-upload"}
                                        className={"bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-fit cursor-pointer duration-200"}
                                    >
                                        Upload PFP
                                    </label>

                                    <input
                                        id={"profile-picture-upload"}
                                        type={"file"}
                                        accept={"image/*"}
                                        className={"hidden"}
                                        onChange={handlePfpChange}
                                    />

                                </div>

                            </div>

                            <div className={"relative flex flex-col"}>

                                <div className={"flex flex-row gap-2 items-center justify-between"}>

                                    <p className={"text-md"}>Display name</p>

                                </div>

                                <input
                                    type={"text"}
                                    className={`input !border-[#ffffff22] !active:border-[#ffffff66] !p-2 !pl-3 !pr-3 !rounded-lg`}
                                    value={displayName || ""}
                                    placeholder={"What should we call you?"}
                                    onChange={(e) => {

                                        setDisplayName(e.target.value);

                                    }}
                                />

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setPage(0);

                            }}
                        >

                            <p className={"text-lg select-none"}>Back</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                await handlePageOne();

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Next</p>

                        </div>

                    </div>

                </div>

                <div className={`absolute ${ page == 2 ? "opacity-100" : "opacity-0 pointer-events-none select-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Make the site look yours</h1>
                        <p className={"text-[17px] font-semibold"}>Make the website look exactly how you&#39;d like. <br /> You can always change these in the Settings.</p>

                    </div>

                    <div className={"flex flex-col gap-2 items-center md:items-start mt-13 md:mt-1 mb-10 md:mb-3 text-lg md:text-[16px] w-full"}>

                        <div className={"flex flex-row md:justify-between justify-evenly overflow-x-scroll md:overflow-hidden md:w-full w-90"}>

                            {

                                colors.map((color, index) => (

                                    <div
                                        className={"flex flex-col items-center justify-center w-15 md:w-12"}
                                        key={index}
                                    >

                                        <div
                                            className={`w-10 h-10 border-2 bg-[#${color.value}] rounded-full cursor-pointer`}
                                            onClick={() => {

                                                setSelected(color.value);
                                                setSiteColor(color.value);

                                            }}
                                            style={{ borderColor: color.value == selected ? "#ffffff66" : "#00000066"}}
                                        ></div>

                                        <p className={"text-sm font-semibold select-none"}>{ color.name }</p>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setPage(1);

                            }}
                        >

                            <p className={"text-lg select-none"}>Back</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                await handlePageTwo();

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Next</p>

                        </div>

                    </div>

                </div>

                <div className={`absolute ${ page == 3 ? "opacity-100" : "opacity-0 pointer-events-none select-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>Additional information</h1>
                        <p className={"text-[17px] font-semibold"}>Set additional information like email, password. <br /> You can always change these in the Settings.</p>

                    </div>

                    <div className={"flex flex-col gap-2 items-center md:items-start mt-13 md:mt-1 mb-10 md:mb-3 text-lg md:text-[16px] w-full"}>

                        <div className={"flex flex-row justify-between items-center w-full"}>

                            <p>Email</p>

                            <div className={"flex flex-row gap-3 items-center"}>

                                <p className={`text-white/70 select-none hover:blur-none duration-200`}>{ defaultEmail && split ? `${split[0].at(0)}${"*".repeat(Math.min(Math.max(split[0].length - 1, 0), 8))}@${split[1]}` : "Not set yet" }</p>

                                <div
                                    className={"flex flex-col items-center justify-center bg-[#212121] hover:bg-[#262626] p-1 rounded-md shadow-md cursor-pointer duration-200"}
                                    onClick={() => {

                                        setEditingEmail(true);
                                        setEmail("");
                                        setEmailPassword("");
                                        setEmailPage(0);

                                    }}
                                >

                                    <GoogleIcon icon={"edit"} className={"scale-80 select-none"} />

                                </div>

                            </div>

                        </div>

                        <div className={"flex flex-row justify-between items-center w-full"}>

                            <p>Password</p>

                            <div className={"flex flex-row gap-3 items-center"}>

                                <div
                                    className={"flex flex-col items-center justify-center bg-[#212121] hover:bg-[#262626] border border-[#ffffff22] p-1 rounded-md shadow-md cursor-pointer duration-200"}
                                    onClick={() => {

                                        setPasswordPage(0);
                                        setEditingPassword(true);

                                    }}
                                >

                                    <p className={"select-none"}>{ user.password ? "Change password" : "Set password" }</p>

                                </div>

                            </div>

                        </div>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setPage(2);

                            }}
                        >

                            <p className={"text-lg select-none"}>Back</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                setPage(4);

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Finish</p>

                        </div>

                    </div>

                </div>

                <div className={`absolute ${ page == 4 ? "opacity-100" : "opacity-0 pointer-events-none select-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300`}>

                    <div className={"flex flex-col gap-2"}>

                        <h1 className={"text-4xl md:text-[27px] font-semibold"}>You are all set!</h1>
                        <p className={"text-[17px] font-semibold"}>Go back to see if you&#39;ve missed anything. <br /> You can always change these in the Settings.</p>

                    </div>

                    <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                            onClick={() => {

                                setPage(3);

                            }}
                        >

                            <p className={"text-lg select-none"}>Back</p>

                        </div>

                        <div
                            className={`flex flex-col items-center justify-center bg-[#${siteColor}dd] hover:bg-[#${siteColor}] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                            onClick={async () => {

                                localStorage.setItem(`onboarding_done_${user.id}`, "true");
                                setOpen(false);
                                setPage(0);

                            }}
                        >

                            <p className={"text-lg font-semibold select-none"}>Finish</p>

                        </div>

                    </div>

                </div>

            </div>

            <ChangeEmailMenu
                user={user}
                setUser={setUser}
                defaultEmail={defaultEmail || ""}
                email={email || ""}
                setEmail={setEmail}
                setDefaultEmail={setDefaultEmail}
                emailPassword={emailPassword}
                setEmailPassword={setEmailPassword}
                editingEmail={editingEmail}
                setEditingEmail={setEditingEmail}
                page={emailPage}
                setPage={setEmailPage}
                siteColor={siteColor}
            />

            <ChangePasswordMenu
                user={user}
                setUser={setUser}
                editingPassword={editingPassword}
                setEditingPassword={setEditingPassword}
                page={passwordPage}
                setPage={setPasswordPage}
                siteColor={siteColor}
            />

        </>

    )

}