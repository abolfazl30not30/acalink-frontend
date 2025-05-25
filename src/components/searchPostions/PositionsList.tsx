/* eslint-disable */
"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Pagination, Spin, Empty } from "antd";
import PositionBox from "@/components/searchPostions/PostitionBox";
import SortDropdown from "@/components/searchPostions/filterDropdown/SortDropdown";
import { usePositions } from "@/hooks/positions/usePositions";

function read(p: URLSearchParams, k: string, d = "") {
    return p.get(k) ?? d;
}

export default function PositionsList() {
    const router = useRouter();
    const sp     = useSearchParams();

    const filters = {
        Text: read(sp, "Text") || undefined,
        Programs: read(sp, "Programs") || undefined,
        HasFund: read(sp, "HasFund") || undefined,
        CountryIds: read(sp, "CountryIds") || undefined,
        UniversityIds: read(sp, "UniversityIds") || undefined,
        UniversityDepartmentIds: read(sp, "UniversityDepartmentIds") || undefined,
        EndDateTime: read(sp, "EndDateTime") || undefined,
        Sort: read(sp, "Sort") as "1" | "2" | "3" | undefined,
    };

    const pageNumber = parseInt(read(sp, "pageNumber", "1"), 10);
    const pageSize   = parseInt(read(sp, "pageSize",   "5"), 10);

    const { data, isLoading } = usePositions(pageNumber, pageSize, filters);

    /* loading */
    if (isLoading && !data) {
        return (
            <div className="flex justify-center py-10">
                <Spin size="large" />
            </div>
        );
    }

    /* empty */
    if (data && data.positions.length === 0) {
        return (
            <div className="py-20">
                <Empty description="No positions found" />
            </div>
        );
    }

    /* helpers */
    const positions  = data?.positions ?? [];
    const pageInfo   = data?.pagination;
    const totalItems =
        pageInfo ? pageInfo.pageSize * pageInfo.totalPage : positions.length;

    /* change page (updates URL then refetches) */
    const goPage = (page: number) => {
        const next = new URLSearchParams(sp.toString());
        next.set("pageNumber", String(page));
        router.replace(`/search-positions?${next.toString()}`, { scroll: false });
    };

    return (
        <>
            {/* header */}
            <div className="mb-4 flex justify-between px-4 py-3 bg-white
                      border-2 border-brandBlue rounded">
        <span className="text-brandBlue text-sm">
          {totalItems} Position{totalItems === 1 ? "" : "s"}
        </span>
                <SortDropdown />
            </div>

            {/* list */}
            <div className="flex flex-col gap-4">
                {positions.map((pos) => (
                    <Link key={pos.positionId} href={`/search-positions/${pos.positionId}`}>
                        <PositionBox {...pos} />
                    </Link>
                ))}
            </div>

            {/* pagination */}
            {pageInfo && (
                <div className="mt-6 flex justify-center">
                    <Pagination
                        current={pageInfo.pageNumber}
                        pageSize={pageInfo.pageSize}
                        total={totalItems}
                        showSizeChanger={false}
                        onChange={goPage}
                    />
                </div>
            )}
        </>
    );
}
