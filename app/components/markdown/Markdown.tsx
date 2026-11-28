import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import remarkBreaks from "remark-breaks";
import "./Markdown.css";
import { useEffect, useState } from "react";
import { Account } from "@/app/lib/types";
import { getIfUser } from "@/app/lib/calls";
import { getAccentColor } from "@/app/lib/settings";

type Props = {
    text: string;
}

export default function ToMarkdown({ text }: Props) {

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

    return (

        <div className={"markdown"}>

            <Markdown
                remarkPlugins={[remarkGfm, remarkBreaks]}
                components={{
                    a: ({ node, ...props }) => (
                        <a
                            {...props}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: `#${getAccentColor(user)}` }}
                        />
                    ),
                }}
            >
                {text}
            </Markdown>

        </div>

    )

}