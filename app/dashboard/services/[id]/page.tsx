import ServiceContent from "@/app/components/dashboard/content/ServiceContent";

export default async function Dashboard({ params }: { params: Promise<{ id: string }>; }) {

    const { id } = await params;

    return <ServiceContent id={Number(id)} />;

}

export const instant = false
