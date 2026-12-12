import NotFound from "@/app/dashboard/not-found";
import { Suspense } from "react";

export default function Page() {

    return (

        <Suspense fallback={null}>

            <NotFound />

        </Suspense>

    );

}