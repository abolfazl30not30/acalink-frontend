/* -----------------------------------------------------------
   src/components/searchPostions/MoreDropdownMenuPosition.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useState } from "react";
import { Dropdown } from "antd";
import type { MenuProps } from "antd";
import { MdFlag, MdOutlineMoreVert } from "react-icons/md";
import { AiFillDislike } from "react-icons/ai";
import { IoMdLink } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

import ReportModal from "@/components/searchPostions/reportModal/ReportModal";
import { useNotInterested } from "@/hooks/positions/positions";
import { toastSuccess, toastError } from "@/lib/toast";

interface Props {
    positionId: number;
}

const MoreDropdownMenuPosition: React.FC<Props> = ({ positionId }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);


    const { status } = useSession();
    const isAuth = status === "authenticated";

    const router = useRouter();

    const notInterested = useNotInterested();

    /* ---------- handlers ---------- */
    const ensureAuth = () => {
        if (isAuth) return true;
        router.push(`/sign-in`);
        return false;
    };

    const onNotInterested = () => {
        if (!ensureAuth()) return;
        notInterested.mutate(positionId, {
            onSuccess: () => toastSuccess("Marked as not interested"),
            onError: () => toastError("Could not mark not interested"),
        });
    };

    const onReportPosition = () => {
        if (!ensureAuth()) return;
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

    /* ---------- menu items ---------- */
    const items: MenuProps["items"] = [
        {
            key: "notInterested",
            disabled: !isAuth,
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
            disabled: !isAuth,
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

    /* ---------- render ---------- */
    return (
        <>
            <Dropdown menu={{ items }} trigger={["click"]}>
                <button className="text-brandGray-darkest text-[2rem] hover:bg-gray-100 rounded-full p-1">
                    <MdOutlineMoreVert />
                </button>
            </Dropdown>

            {isAuth && (
                <ReportModal
                    positionId={positionId}
                    isModalOpen={isModalOpen}
                    setIsModalOpen={setIsModalOpen}
                />
            )}
        </>
    );
};

export default MoreDropdownMenuPosition;
