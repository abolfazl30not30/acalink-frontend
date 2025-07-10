// app/search-positions/[positionId]/page.tsx
import React from "react";
import PositionDetails from "@/components/searchPostions/PositionDetails";

type PageProps = {
    params: Promise<{ positionId: string }>;
};

export default async function PositionDetailPage({ params }: PageProps) {
    const { positionId } = await params;

    const res = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/Get?positionId=${positionId}`,
        { next: { revalidate: 60 } }
    );
    const data = await res.json();

    return <PositionDetails data={data} />;
}
