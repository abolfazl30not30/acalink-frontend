/* -----------------------------------------------------------
   Page that shows a single position preview inside the
   application-history panel route.
   ----------------------------------------------------------- */
import React from "react";
import PositionPreview from "@/components/panel/applicationHistory/PositionPreview";

type PageProps = {
    params: Promise<{ positionId: string }>;
};

export default async function PositionPreviewPage({ params }: PageProps) {

    const { positionId } = await params;
    const idNum = Number(positionId)
    return (
        <div className="w-full flex justify-center bg-mainBackground">
            <div className="md:my-10 w-full md:w-2/3 bg-white py-5 md:py-10 mb-10 md:mb-0">
                {isNaN(idNum) ? (
                    <p className="text-center text-red-500">
                        Invalid position ID in URL.
                    </p>
                ) : (
                    <PositionPreview positionId={idNum} />
                )}
            </div>
        </div>
    );
}
