import { Suspense } from "react";
import Loading from "@/components/loading/Loading";
import DocsClient from "./DocsClient";

export default function Page({ params }: { params: Promise<{ path: string }> }) {

    return (

        <Suspense fallback={<Loading seconds={0.4} />}>

            <DocsResolver params={params} />
            
        </Suspense>

    );

}

async function DocsResolver({ params }: { params: Promise<{ path: string }> }) {

    const { path } = await params;
    return <DocsClient path={path} />;

}