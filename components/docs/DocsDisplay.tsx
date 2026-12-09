import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import ToMarkdown from "@/components/markdown/Markdown";

export default function DocsDisplay({ docs_path }: { docs_path: string }) {

    const router = useRouter();

    const [title, setTitle] = useState("");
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

                <h1 className="text-6xl font-semibold">{ title }</h1>

            </div>

            <div className={"flex flex-start gap-2 text-start"}>

                <ToMarkdown text={content} />

            </div>

        </>

    );

}