import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import documents from "@/public/docs/map.json";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ path: string }> }
) {

    const { path: docsPath } = await params;

    const document = documents.user.find(
        item => item.path === docsPath
    );

    if (!document) {

        return NextResponse.json(
            { error: "Document not found" },
            { status: 404 }
        );

    }

    try {

        const filePath = path.join(
            process.cwd(),
            "public/docs",
            `${docsPath}.md`
        );

        const content = await fs.readFile(filePath, "utf-8");

        return NextResponse.json({
            title: document.name,
            content
        });

    } catch {

        return NextResponse.json(
            { error: "Could not read document" },
            { status: 500 }
        );

    }

}