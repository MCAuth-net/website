import GoogleIcon from "@/components/icons/GoogleIcon";
import { Dispatch, SetStateAction, useState } from "react";
import {AuthorizedClient, reportClient} from "@/lib/calls";
import { getInitials } from "@/lib/settings";
import { useDashboard } from "@/components/context/DashboardContext";
import toast from "react-hot-toast";

export default function ReportApplication({ open, setOpen, service }: { open: boolean, setOpen: Dispatch<SetStateAction<boolean>>, service: AuthorizedClient }) {

    const { user, setUser, siteColor, setSiteColor, setTopBar } = useDashboard();

    const [page, setPage] = useState(0);
    const [type, setType] = useState<number>(-1);

    const formatted = new Date(service.authorized_at * 1000).toLocaleDateString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        timeZone: "UTC",
    });

    const handleReport = async () => {

        if (type === 0) {

            toast.success("Reported successfully!");
            setPage(2);

            return;

        }

        const reportRequest = await reportClient(service.id, type);

        if (!reportRequest.success) {

            toast.error(reportRequest.error || "Couldn't report service!");

        } else {

            toast.success("Reported successfully!");
            setPage(2);

        }

    }

    return (

         <>

             <div
                 className={`block fixed top-0 left-0 w-screen h-screen bg-black/50 z-100 cursor-pointer ${open ? "opacity-100" : "opacity-0 pointer-events-none"} transition-[opacity,h] duration-200 z-101`}
                 onClick={() => {

                     setOpen(false);

                     setTimeout(() => {

                         setType(-1);
                         setPage(0);

                     }, 200);

                 }}
             ></div>

             <div className={
                      `fixed -bottom-300 right-[50%] translate-x-[50%] w-screen h-[85vh] md:bottom-[50%] md:right-[50%] md:translate-[50%] md:w-110 ${page == 0 ? "md:h-130" : page == 1 ? "md:h-100" : page == 2 ? "md:h-80" : ""} rounded-t-2xl md:rounded-xl shadow-xl shadow-[#00000033] bg-[#1e1e1e] z-101 ${open ? "opacity-100 bottom-0" : "opacity-0 -bottom-300 md:bottom-0 pointer-events-none"} transition-[opacity,bottom] md:transition-[opacity,height] duration-200 border border-[#ffffff22]`
                  }>

                 <div
                     className={"hidden md:flex flex-col items-center justify-center absolute top-3 right-3 rounded-full bg-transparent hover:bg-[#2e2e2e] h-10 w-10 duration-200 z-100"}
                     onClick={() => {

                         setOpen(false);

                         setTimeout(() => {

                             setType(-1);
                             setPage(0);

                         }, 200);

                     }}
                 >

                     <GoogleIcon icon={"close"} className={"text-white/50 scale-125 cursor-pointer select-none"} />

                 </div>

                 <div className={`absolute ${ page == 0 ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300 overflow-hidden`}>

                     <div className={"flex flex-col gap-2"}>

                         <h1 className={"text-4xl md:text-[27px] font-semibold"}>Report { service.name }?</h1>
                         <p className={"text-[17px] font-semibold"}>Are you sure you want to report this service?</p>

                     </div>

                     <div className={"flex flex-col gap-1 items-center justify-center w-full h-fit p-2 bg-[#2e2e2e] border border-[#ffffff22] rounded-lg shadow-md mt-2 mb-3"}>

                         <div
                             className={"flex flex-row items-center justify-between w-full h-20 pr-2.5 pl-2.5 hover:bg-[#3a3a3a] rounded-xl duration-200 cursor-pointer select-none"}
                             onClick={() => {

                                 setPage(1);
                                 setType(0);

                             }}
                         >

                             <p className={"text-xl font-semibold"}>I don&#39;t like it</p>

                             <GoogleIcon icon={"arrow_forward_ios"} className={"scale-85 text-white/70"} />

                         </div>

                         <div
                             className={"flex flex-row items-center justify-between w-full h-20 pr-2.5 pl-2.5 hover:bg-[#3a3a3a] rounded-xl duration-200 cursor-pointer select-none"}
                             onClick={() => {

                                 setPage(1);
                                 setType(1);

                             }}
                         >

                             <p className={"text-xl font-semibold"}>Spam</p>

                             <GoogleIcon icon={"arrow_forward_ios"} className={"scale-85 text-white/70"} />

                         </div>

                         <div
                             className={"flex flex-row items-center justify-between w-full h-20 pr-2.5 pl-2.5 hover:bg-[#3a3a3a] rounded-xl duration-200 cursor-pointer select-none"}
                             onClick={() => {

                                 setPage(1);
                                 setType(2);

                             }}
                         >

                             <p className={"text-xl font-semibold"}>Harmful picture or description</p>

                             <GoogleIcon icon={"arrow_forward_ios"} className={"scale-85 text-white/70"} />

                         </div>

                         <div
                             className={"flex flex-row items-center justify-between w-full h-20 pr-2.5 pl-2.5 hover:bg-[#3a3a3a] rounded-xl duration-200 cursor-pointer select-none"}
                             onClick={() => {

                                 setPage(1);
                                 setType(3);

                             }}
                         >

                             <p className={"text-xl font-semibold"}>Exposing private identifying information</p>

                             <GoogleIcon icon={"arrow_forward_ios"} className={"scale-85 text-white/70"} />

                         </div>

                     </div>

                 </div>

                 <div className={`absolute ${ page == 1 ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300 overflow-hidden`}>

                     <div className={"flex flex-col gap-2"}>

                         <h1 className={"text-4xl md:text-[27px] font-semibold"}>Report summary</h1>
                         <p className={"text-[17px] font-semibold"}>By submitting this report you confirm that it is truthful and made in good faith.</p>

                     </div>

                     <div className={"flex flex-col gap-2 items-start w-full"}>

                         <p className={"font-semibold text-white/70 select-none"}>Selected Service</p>

                         <div className={"flex flex-row gap-2 items-center w-full h-20 0 p-1 pl-2 pr-2 border border-[#ffffff22] rounded-lg shadow-md"}>

                             <div className={"relative flex flex-col items-center justify-center w-15 h-15 border border-[#ffffff22] rounded-full shadow-md overflow-hidden"}>

                                 <img
                                     src={`https://api.mcauth.net/v1/client/pfp?id=${service.id}`}
                                     alt={""}
                                     className={"absolute object-cover"}
                                 />

                                 <p className={"font-mono text-2xl select-none"}>{ getInitials(service.name) }</p>

                             </div>

                             <div className={"flex flex-col mt-1 mb-1"}>

                                 <p className={"font-semibold text-lg"}>{ service.name }</p>

                                 <p className={"text-[15px]"}>Authorized at { formatted }</p>

                             </div>

                         </div>

                         <div className={"flex flex-col gap-1"}>

                             <p className={"font-semibold text-white/70 select-none"}>Report Category</p>

                             <div className={"flex flex-row gap-2 items-center"}>

                                 <div className={`w-2 h-2 bg-[#${siteColor}] rounded-full`} />

                                 <p>{ type === 0 ? "I don't like it" : type === 1 ? "Spam" : type === 2 ? "Harmful picture or description" : type === 3 ? "Exposing private identifying information" : "?" }</p>

                             </div>

                         </div>

                     </div>

                     <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                         <div
                             className={`flex flex-col items-center justify-center bg-[#262626] hover:bg-[#2e2e2e] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                             onClick={() => {

                                 setPage(0);

                                 setTimeout(() => {

                                     setType(-1);

                                 }, 200);

                             }}
                         >

                             <p className={"text-lg select-none"}>Go back</p>

                         </div>

                         <div
                             className={`flex flex-col items-center justify-center bg-[#c83030dd] hover:bg-[#c83030] cursor-pointer border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full duration-200`}
                             onClick={async () => {

                                 await handleReport();

                             }}
                         >

                             <p className={"text-lg font-semibold select-none"}>Submit Report</p>

                         </div>

                     </div>

                 </div>

                 <div className={`absolute ${ page == 2 ? "opacity-100" : "opacity-0 pointer-events-none"} flex flex-col gap-1 items-center md:items-start md:justify-between md:p-8 md:pl-7 md:pr-7 md:mt-2 p-7 w-full h-full transition-[top,opacity] duration-300 overflow-hidden`}>

                     <div className={"flex flex-col gap-2"}>

                         <h1 className={"text-4xl md:text-[27px] font-semibold"}>Thank you for your report!</h1>
                         <p className={"text-[17px] font-semibold"}>Thanks for helping with improving our platform!</p>

                     </div>

                     <div className={"relative flex flex-col gap-2 items-start justify-center w-full h-30 md:h-full select-none"}>

                         <GoogleIcon icon={"check_circle"} className={"absolute left-[50%] translate-x-[-50%] text-white/70 scale-450"} />

                     </div>

                     <div className={"flex flex-row gap-2 justify-between w-full mt-10 md:mt-0"}>

                         <div
                             className={`flex flex-col items-center justify-center bg-[#${siteColor}] hover:bg-[#${siteColor}] border border-[#ffffff22] p-1 pr-2 pl-2 rounded-md text-sm w-full cursor-pointer duration-200`}
                             onClick={() => {

                                setOpen(false);

                                 setTimeout(() => {

                                     setType(-1);
                                     setPage(0);

                                 }, 200);

                             }}
                         >

                             <p className={"text-lg select-none font-semibold"}>Close</p>

                         </div>

                     </div>

                 </div>

             </div>

         </>

    )

}