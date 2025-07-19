/* -----------------------------------------------------------
   src/components/searchPostions/PositionDetails.tsx
   ----------------------------------------------------------- */
"use client";

import React, {useState} from "react";
import {IoBookmark, IoBookmarkOutline, IoSend} from "react-icons/io5";
import {MdLocationPin, MdOutlineAccessTimeFilled, MdOutlineApartment,} from "react-icons/md";
import {FaBuilding} from "react-icons/fa6";
import {Button, Divider, Spin, Tag} from "antd";
import MoreDropdownMenuPosition from "@/components/searchPostions/MoreDropdownMenuPosition";
import type {Position} from "@/types/types";
import PositionApplyModal from "@/components/searchPostions/apply/PositionApplyModal";
import {useHasApplied} from "@/hooks/positionApply/positionApply";
import {useSession} from "next-auth/react";
import {useIsBookmark, useToggleBookmark,} from "@/hooks/positions/positions";
import Link from "next/link";
import {IoMdArrowRoundBack} from "react-icons/io";
import {usePathname, useRouter} from "next/navigation";

const formatDate = (iso: string): string => {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

const PositionDetails: React.FC<{ data: Position }> = ({data}) => {
    const {
        positionId,
        title,
        description,
        countryName,
        cityName,
        universityName,
        universityDepartmentName,
        startDateTime,
        endDateTime,
        hasFund,
        professorName,
    } = data;
    const {status} = useSession();
    const router = useRouter();

    const [applyOpen, setApplyOpen] = useState(false);
    const {data: alreadyApplied, isLoading: applyLoading} = useHasApplied(positionId,status === "authenticated");

    const {
        data: isBookmarked,
        isLoading: bookmarkLoading,
    } = useIsBookmark(positionId, status === "authenticated");

    const toggle = useToggleBookmark();

    const handleToggle = () => {
        toggle.mutate(positionId);
    };

    const pathname = usePathname()
    const hasId = /^\/panel\/applications-history\/[^/]+$/.test(pathname);

    const handleApplyClick = () => {
        if (status !== "authenticated") {
            router.push(
                `/sign-in`
            );
            return;
        }
        /* logged in */
        setApplyOpen(true);
    };
    return (
        <>
            {
                !hasId && (
                    <div className="md:hidden px-3 bg-brandBlue-darkest text-white flex justify-between items-center py-2">
                        <Link className="flex items-center" href="/search-positions">
                            <IoMdArrowRoundBack/>
                            <span className="ml-1">Back</span>
                        </Link>
                        <button
                            onClick={handleToggle}
                            disabled={bookmarkLoading || toggle.isPending}
                            className="text-white text-[2rem] flex items-center">
                            {bookmarkLoading || toggle.isPending ? (
                                <Spin size="small"/>
                            ) : isBookmarked ? (
                                <IoBookmark/>
                            ) : (
                                <IoBookmarkOutline/>
                            )}
                        </button>
                    </div>
                )
            }
            <div className="px-12 py-7 flex flex-col gap-2">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <h4 className="text-2xl font-[500]">{title}</h4>
                    <div className="flex gap-2 items-center">
                        {status === "authenticated" && (
                            <button
                                onClick={handleToggle}
                                disabled={bookmarkLoading || toggle.isPending}
                                className={`${!hasId && ('hidden md:block')} text-brandGray-darkest text-[2rem] flex items-center`}
                            >
                                {bookmarkLoading || toggle.isPending ? (
                                    <Spin size="small"/>
                                ) : isBookmarked ? (
                                    <IoBookmark/>
                                ) : (
                                    <IoBookmarkOutline/>
                                )}
                            </button>
                        )}
                        <MoreDropdownMenuPosition positionId={positionId}/>
                    </div>
                </div>

                {/* Meta info */}
                <div className="flex flex-col gap-5 mt-6">
                    <div className="flex flex-col md:flex-row gap-5 md:gap-20">
                        <div className="text-brandGray-darkest flex gap-2 items-center">
                            <MdLocationPin className="text-xl"/>
                            <span>
                {countryName}
                                {cityName ? `, ${cityName}` : ""}
              </span>
                        </div>
                        <div className="text-brandGray-darkest flex gap-2 items-center">
                            <MdOutlineApartment className="text-xl"/>
                            <span>{universityName}</span>
                        </div>
                    </div>

                    <div className="flex gap-20">
                        <div className="text-brandGray-darkest flex gap-2 items-center">
                            <FaBuilding className="text-xl"/>
                            <span>{universityDepartmentName}</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-5 md:gap-10">
                        <div className="text-brandGray-darkest flex gap-2 items-center">
                            <MdOutlineAccessTimeFilled className="text-xl"/>
                            <span>Deadline:</span>
                            <span className="text-brandGray">
                {formatDate(endDateTime)}
              </span>
                        </div>
                        <div className="ml-6 md:ml-0 text-brandGray-darkest flex gap-2 items-center">
                            <span>Start date:</span>
                            <span className="text-brandGray">
                {formatDate(startDateTime)}
              </span>
                        </div>
                        <Tag
                            className="!px-5 !py-1 w-20"
                            color={hasFund ? "green" : undefined}
                        >
                            {hasFund ? "Funded" : "Unfunded"}
                        </Tag>
                    </div>

                    <div className="mt-5">
                        <Button
                            size="large"
                            type="primary"
                            className="!px-5"
                            loading={status === "authenticated" && applyLoading}
                            disabled={status === "authenticated" && alreadyApplied}
                            onClick={handleApplyClick}
                        >
                            {status === "authenticated" && !alreadyApplied && <IoSend />}
                            <span>{status !== "authenticated" ? "Sign in to apply" : alreadyApplied ? "Applied" : "Apply"}</span>
                        </Button>
                    </div>
                </div>

                <Divider/>

                {/* Professor & Description */}
                <div className="flex flex-col gap-4">
                    <div className="text-brandBlack flex gap-1">
                        <span>Posted by:</span>
                        <h4>{professorName}</h4>
                    </div>
                    <p className="text-brandGray">
                        Please apply only through AcaLink. Direct emails to the professor
                        may not be reviewed.
                    </p>

                    <div className="text-brandBlack flex flex-col gap-3">
                        <h5 className="text-xl font-[500]">Description</h5>
                        <p>{description}</p>
                    </div>
                </div>
            </div>

            {status === "authenticated" && (
                <PositionApplyModal
                    open={applyOpen}
                    onClose={() => setApplyOpen(false)}
                    positionId={positionId}
                />
            )}
        </>
    );
};

export default PositionDetails;
