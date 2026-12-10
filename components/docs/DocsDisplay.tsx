import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ToMarkdown from "@/components/markdown/Markdown";
import GoogleIcon from "@/components/icons/GoogleIcon";

export default function DocsDisplay({ docs_path }: { docs_path: string }) {

    const router = useRouter();

    const [title, setTitle] = useState("");
    const [back, setBack] = useState("");
    const [next, setNext] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {

        const loadDocument = async () => {

            try {

                const response = await fetch(
                    `/api/docs/${docs_path}`
                );

                if (!response.ok) {

                    router.replace("/docs");
                    return;

                }

                const data = await response.json();

                setTitle(data.title);
                setBack(data.back);
                setNext(data.next);
                setContent(data.content);

            } catch (error) {

                router.replace("/docs");

            }

        };

        void loadDocument();

    }, [docs_path, router]);

    return (

        <>

            <div className="text-center">

                <h1 className="text-5xl font-semibold">{ title }</h1>

            </div>

            <div className={"flex flex-col gap-2 text-start w-full lg:w-200"}>

                <ToMarkdown text={content} className={"flex flex-col gap-3"} />

            </div>

            <div className={"flex flex-col lg:flex-row gap-8 w-full lg:w-200"}>

                { back !== "" && <div
                    className={"flex flex-row gap-4 items-center w-full lg:h-25 p-4 bg-[#1e1e1e] hover:bg-[#262626] border border-[#ffffff22] rounded-xl shadow-md duration-200 cursor-pointer"}
                    onClick={() => {

                        router.push(`/docs/${back}`);

                    }}
                >

                    <GoogleIcon icon={"chevron_left"} className={"select-none scale-150"} />

                    <div className={"flex flex-col gap-1 justify-center"}>

                        <p className={"font-semibold text-xl"}>Previous guide</p>
                        <p className={"text-white/70"}>Click to navigate to the previous guide</p>

                    </div>

                </div> }

                { next !== "" && <div
                    className={"flex flex-row gap-4 items-center justify-between w-full lg:h-25 p-4 bg-[#1e1e1e] hover:bg-[#262626] border border-[#ffffff22] rounded-xl shadow-md duration-200 cursor-pointer"}
                    onClick={() => {

                        router.push(`/docs/${next}`);

                    }}
                >

                    <div className={"flex flex-col gap-1 justify-center"}>

                        <p className={"font-semibold text-xl"}>Next guide</p>
                        <p className={"text-white/70"}>Click to navigate to the next guide</p>

                    </div>

                    <GoogleIcon icon={"chevron_right"} className={"select-none scale-150"} />

                </div> }

            </div>

        </>

    );

}