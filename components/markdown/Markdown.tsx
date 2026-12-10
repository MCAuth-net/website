import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import remarkBreaks from "remark-breaks";
import "./Markdown.css";
import { useEffect, useState } from "react";
import { Account } from "@/lib/types";
import { getIfUser } from "@/lib/calls";
import { getAccentColor } from "@/lib/settings";

type Props = {
    text: string;
    className?: string;
}

export default function ToMarkdown({ text, className = "" }: Props) {

    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {

        void getIfUser().then(setUser);

    }, []);

    return (

        <div className={`markdown ${className}`}>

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