"use client";
import React, { useState } from "react";
import { Dropdown } from "antd";
import { MdFlag, MdOutlineMoreVert } from "react-icons/md";
import type { MenuProps } from "antd";
import { AiFillDislike } from "react-icons/ai";
import { IoMdLink } from "react-icons/io";
import ReportModal from "@/components/searchPostions/reportModal/ReportModal";
import { useNotInterested } from "@/hooks/positions/positions";
import { toastSuccess, toastError } from "@/lib/toast";

interface Props {
    positionId: number;
}

const MoreDropdownMenuPosition: React.FC<Props> = ({ positionId }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const notInterested = useNotInterested();

    const onNotInterested = () => {
        notInterested.mutate(positionId, {
            onSuccess: () => toastSuccess("Marked as not interested"),
            onError: () => toastError("Could not mark not interested"),
        });
    };

    const onReportPosition = () => {
        setIsModalOpen(true);
    };

    const onCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toastSuccess("Link copied to clipboard");
        } catch {
            toastError("Could not copy link");
        }
    };

    const items: MenuProps["items"] = [
        {
            key: "notInterested",
            label: (
                <div className="flex items-center gap-2">
                    <AiFillDislike className="text-brandGray" />
                    <span>Not interested</span>
                </div>
            ),
            onClick: onNotInterested,
        },
        {
            key: "reportPosition",
            label: (
                <div className="flex items-center gap-2">
                    <MdFlag className="text-brandGray" />
                    <span>Report position</span>
                </div>
            ),
            onClick: onReportPosition,
        },
        {
            key: "copyLink",
            label: (
                <div className="flex items-center gap-2">
                    <IoMdLink className="text-brandGray" />
                    <span>Copy link</span>
                </div>
            ),
            onClick: onCopyLink,
        },
    ];

    return (
        <>
            <Dropdown menu={{ items }} trigger={["click"]}>
                <button className="text-brandGray-darkest text-[2rem] hover:bg-gray-100 rounded-full p-1">
                    <MdOutlineMoreVert />
                </button>
            </Dropdown>
            <ReportModal
                positionId={positionId}
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
            />
        </>
    );
};

export default MoreDropdownMenuPosition;
