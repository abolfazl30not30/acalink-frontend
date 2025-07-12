/* -----------------------------------------------------------
   src/app/search-positions/page.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Tabs, Pagination, Spin, Empty } from "antd";
import PositionBox from "@/components/searchPostions/PostitionBox";
import SortDropdown from "@/components/searchPostions/filterDropdown/SortDropdown";
import { useSession } from "next-auth/react";
import {
    usePositions,
    useRecommendedPositions,
    useBookmarkedPositions,
} from "@/hooks/positions/positions";

function read(p: URLSearchParams, k: string, d = "") {
    return p.get(k) ?? d;
}

export default function PositionsList() {
    const router = useRouter();
    const sp = useSearchParams();
    const { status } = useSession();

    // parse filters + pagination from URL
    const filters = {
        Text: read(sp, "Text") || undefined,
        Programs: read(sp, "Programs") || undefined,
        HasFund: read(sp, "HasFund") || undefined,
        CountryIds: read(sp, "CountryIds") || undefined,
        UniversityIds: read(sp, "UniversityIds") || undefined,
        UniversityDepartmentIds: read(sp, "UniversityDepartmentIds") || undefined,
        EndDateTime: read(sp, "EndDateTime") || undefined,
        Sort: (read(sp, "Sort") as "1" | "2" | "3") || undefined,
    };
    const pageNumber = parseInt(read(sp, "pageNumber", "1"), 10);
    const pageSize = parseInt(read(sp, "pageSize", "5"), 10);

    // tab state for authenticated users
    const [activeTab, setActiveTab] = useState<"recommended" | "saved">(
        "recommended"
    );

    // call all hooks unconditionally
    const allHook = usePositions(pageNumber, pageSize, filters);
    const recHook = useRecommendedPositions(pageNumber, pageSize, filters,status === "authenticated");
    const bookHook = useBookmarkedPositions(pageNumber, pageSize, filters,status === "authenticated");

    // pick data & loading based on auth + tab
    let data = allHook.data;
    let isLoading = allHook.isLoading;

    if (status === "authenticated") {
        if (activeTab === "saved") {
            data = bookHook.data;
            isLoading = bookHook.isLoading;
        } else {
            data = recHook.data;
            isLoading = recHook.isLoading;
        }
    }

    const positions = data?.positions ?? [];
    const pageInfo = data?.pagination;
    const totalItems =
        pageInfo ? pageInfo.pageSize * pageInfo.totalPage : positions.length;

    const goPage = (page: number) => {
        const next = new URLSearchParams(sp.toString());
        next.set("pageNumber", String(page));
        router.replace(`/search-positions?${next.toString()}`, {
            scroll: false,
        });
    };

    return (
        <>
            {status === "authenticated" && (
                <Tabs
                    activeKey={activeTab}
                    onChange={(key) => setActiveTab(key as "recommended" | "saved")}
                    className="!w-full mb-4"
                >
                    <Tabs.TabPane tab="Recommended" key="recommended" />
                    <Tabs.TabPane tab="Saved" key="saved" />
                </Tabs>
            )}

            <div className="mb-4 flex justify-between px-4 py-3 bg-white border-2 border-brandBlue rounded">
        <span className="text-brandBlue text-sm">
          {totalItems} Position{totalItems === 1 ? "" : "s"}
        </span>
                <SortDropdown />
            </div>

            {data && data.positions.length === 0 ? (
                <div className="py-20">
                    <Empty description="No positions found" />
                </div>
            ) : isLoading && !data ? (
                <div className="flex justify-center py-10">
                    <Spin size="large" />
                </div>
            ) : (
                <div>
                    <div className="flex flex-col gap-4">
                        {positions.map((pos) => (
                            <Link
                                key={pos.positionId}
                                href={`/search-positions/${pos.positionId}`}
                            >
                                <PositionBox {...pos} />
                            </Link>
                        ))}
                    </div>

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
                </div>
            )}
        </>
    );
}
