// app/search-positions/[positionId]/page.tsx
import React from "react";
import PositionDetails from "@/components/searchPostions/PositionDetails";

type PageProps = {
    params: Promise<{ positionId: string }>;
};

export default async function PositionDetailPage({ params }: PageProps) {
    const { positionId } = await params;

    const res = await fetch(
        `http://localhost:5000/Get?positionId=${positionId}`,
        { next: { revalidate: 60 } }
    );
    const data = await res.json();

    return <PositionDetails data={data} />;
}
