
"use client";

import React from "react";
import { Spin, Result } from "antd";
import { usePositionParameters } from "@/hooks/positions/positions";
import PositionDetails from "@/components/searchPostions/PositionDetails";

interface Props {
    positionId: number;
}

const PositionPreview: React.FC<Props> = ({ positionId }) => {
    const { data, isLoading, error } = usePositionParameters(positionId);

    if (isLoading) {
        return (
            <div className="flex justify-center py-16">
                <Spin size="large" />
            </div>
        );
    }

    if (error || !data) {
        return (
            <Result
                status="error"
                title="Could not load position"
                subTitle={error?.message ?? "Please try again later."}
            />
        );
    }

    return <PositionDetails data={data} />;
};

export default PositionPreview;
