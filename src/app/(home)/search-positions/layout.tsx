// app/search-positions/layout.tsx
"use client";

import React, { Suspense } from "react";
import { useParams } from "next/navigation";
import SearchBox from "@/components/searchPostions/SearchBox";
import PositionsList from "@/components/searchPostions/PositionsList";
import {Empty} from "antd";
import useMediaQuery from "@/hooks/useMediaQuery/useMediaQuery";


export default function SearchPositionsLayout({
                                                  children,
                                              }: {
    children: React.ReactNode;
}) {
    // desktop breakpoint
    const isDesktop = useMediaQuery("(min-width: 768px)");
    // check if URL is /search-positions/[positionId]
    const { positionId } = useParams();
    const showSearchBox = isDesktop || !positionId;
    return (
        <Suspense>
            {showSearchBox && <SearchBox />}
            <section className="md:pt-6 pb-12 w-full bg-mainBackground flex justify-center">
                {isDesktop ? (
                    // ── DESKTOP: two-column view ─────────────────────
                    <div className="flex w-full md:w-3/4 gap-5">
                        {/* left: list */}
                        <div className="w-1/3">
                            <PositionsList />
                        </div>

                        {/* right: details or placeholder */}
                        <div className="w-2/3 bg-white p-4">
                            {positionId ? (
                                children
                            ) : (
                                <div className="py-20">
                                    <Empty description="Select a position" />
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // ── MOBILE: list or details, full-width ─────────
                    <div className="w-full md:w-3/4">
                        {!positionId ? <PositionsList /> : <div className="bg-white">{children}</div>}
                    </div>
                )}
            </section>
        </Suspense>
    );
}
