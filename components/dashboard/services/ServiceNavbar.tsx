"use client"

import GoogleIcon from "@/components/icons/GoogleIcon";
import { Service } from "@/lib/types";
import {Dispatch, SetStateAction, useEffect, useRef, useState} from "react";
import { getInitials } from "@/lib/settings";
import { listClients } from "@/lib/calls";
import { useRouter } from "next/navigation";

export default function ServiceNavbar({ service, page, setPage }: { service: Service, page: number, setPage: Dispatch<SetStateAction<number>> }) {

    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [servicePfp, setServicePfp] = useState<string | null>(null);

    const [categoriesOpen, setCategoriesOpen] = useState<Record<number, boolean>>({});

    const [services, setServices] = useState<Service[]>([]);

    const isOpen = (id: number): boolean => {

        return categoriesOpen[id];

    };

    useEffect(() => {

        (async () => {

            const servicesRequest = await listClients();

            if (!("success" in servicesRequest)) {

                setServices(servicesRequest);

            }

            const response = await fetch(
                `https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(service.id)}`
            );

            if (response.ok) {

                const blob = await response.blob();
                setServicePfp(URL.createObjectURL(blob));

            }

        })();

    }, [service.id]);

    useEffect(() => {

        function handleClick(e: PointerEvent) {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setDropdownOpen(false);
            }

        }

        document.addEventListener("pointerdown", handleClick);

        return () => {
            document.removeEventListener("pointerdown", handleClick);
        };

    }, []);

    return (

        <>

            <div
                className={"relative flex flex-col gap-2 w-full md:w-55 min-w-0 shrink-0"}
                ref={dropdownRef}
            >

                <a
                    href={"/dashboard/services"}
                    className={"flex flex-row gap-2 text-white/70 hover:text-white/90 duration-200 w-min select-none"}
                >

                    <GoogleIcon icon={"arrow_left_alt"} />

                    <p>Services</p>

                </a>

                <div
                    className={`relative flex flex-row items-center justify-between w-full h-12 pr-2 pl-2 bg-[#1e1e1e] border border-[#ffffff22] ${dropdownOpen ? "rounded-t-lg" : "rounded-lg"} select-none cursor-pointer`}
                    onClick={() => {

                        setDropdownOpen(!dropdownOpen);

                    }}
                >

                    <div className={"flex flex-row gap-2 items-center max-w-full"}>

                        <div className={"relative flex flex-col items-center justify-center min-w-9 min-h-9 p-1 bg-[#2e2e2e] border border-[#ffffff22] rounded-full overflow-hidden"}>

                            <img
                                src={`https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(service.id)}`}
                                alt={""}
                                className={"absolute select-none w-full h-full object-cover z-1"}
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                            />

                            <p className="font-mono text-md select-none">{getInitials(service.name)}</p>

                        </div>

                        <p className={"text-ellipsis truncate min-w-0 mr-5"}>{ service.name }</p>

                    </div>

                    <div className={"absolute right-2 flex flex-col items-center justify-center select-none"}>

                        <GoogleIcon icon={"keyboard_arrow_down"} className={`${dropdownOpen ? "rotate-180" : ""} duration-200`} />

                    </div>

                </div>

                <div className={`absolute top-19.5 left-0 flex flex-col gap-2 w-full min-h-11.5 max-h-60 ${dropdownOpen ? "opacity-100" : "opacity-0 pointer-events-none"} bg-[#1e1e1e] border border-[#ffffff22] rounded-b-lg shadow-md z-10 overflow-hidden`}>

                    <div className={"flex flex-col gap-1 items-center overflow-y-scroll"}>

                        { services.map((listService) => {

                            if (listService.id === service.id) return null;

                            return (

                                <div
                                    className={"flex flex-row gap-2 items-center w-full p-1 pr-2 pl-2 hover:bg-[#2f2f2f] cursor-pointer duration-200 select-none"}
                                    onClick={() => {

                                        router.push(`/dashboard/services/${listService.id}`);

                                    }}
                                    key={listService.id}
                                >

                                    <div className={"relative flex flex-col items-center justify-center w-9 h-9 p-1 bg-[#2e2e2e] border border-[#ffffff22] rounded-full overflow-hidden"}>

                                        <img
                                            src={`https://api.mcauth.net/v1/client/pfp?id=${encodeURIComponent(listService.id)}`}
                                            alt={""}
                                            className={"absolute select-none w-full h-full object-cover z-1"}
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                            }}
                                        />

                                        <p className="font-mono text-md select-none">{getInitials(listService.name)}</p>

                                    </div>

                                    <p className={"text-ellipsis truncate min-w-0"}>{listService.name}</p>

                                </div>

                            )

                        })}

                    </div>

                </div>

                <div className={"flex flex-col gap-2 mt-2"}>

                    <div
                        className={"relative flex flex-row gap-2 select-none p-1 cursor-pointer"}
                        onClick={() => {

                            setCategoriesOpen(prevState => ({
                                ...prevState,
                                0: !isOpen(0)
                            }));

                        }}
                    >

                        <GoogleIcon icon={"home"} type={"filled"} />

                        <p className={`font-semibold`}>Overview</p>

                        <div className={"absolute right-2"}>

                            <GoogleIcon icon={"keyboard_arrow_down"} className={`${isOpen(0) ? "rotate-180" : ""}`} />

                        </div>

                    </div>

                    <div className={`${isOpen(0) ? "hidden" : "flex"} flex-col gap-1 w-full`}>

                        <div
                            className={`flex flex-row gap-2 ${page === 0 ? "text-white bg-[#ffffff1a]" : "text-white/70"} p-2 pr-3 pl-3 w-full hover:bg-[#ffffff22] rounded-md select-none duration-200 cursor-pointer`}
                            onClick={() => {

                                setPage(0);

                            }}
                        >

                            <p>General</p>

                        </div>

                        <div
                            className={`flex flex-row gap-2 ${page === 1 ? "text-white bg-[#ffffff1a]" : "text-white/70"} p-2 pr-3 pl-3 w-full hover:bg-[#ffffff22] rounded-md select-none duration-200 cursor-pointer`}
                            onClick={() => {

                                setPage(1);

                            }}
                        >

                            <p>OAuth</p>

                        </div>

                    </div>

                </div>

            </div>

        </>

    )

}