// app/search-positions/[positionId]/page.tsx
import React from "react";
import PositionDetails from "@/components/searchPostions/PositionDetails";

type Props = { params: { positionId: string } };

export default async function PositionDetailPage({ params }: Props) {
    const { positionId } = params;
    // fetch from your API
    const res = await fetch(
        `http://localhost:5000/Get?positionId=${positionId}`,
        { next: { revalidate: 60 } }
    );
    const data = await res.json();

    return <PositionDetails data={data} />;
}
