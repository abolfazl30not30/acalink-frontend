/* -----------------------------------------------------------
   src/components/panel/messages/MoreDropdownMenu.tsx
   ----------------------------------------------------------- */
"use client";

import React from "react";
import { Dropdown } from "antd";
import type { MenuProps } from "antd";
import { MdOutlineMoreVert } from "react-icons/md";
import { AiOutlineDelete } from "react-icons/ai";
import { GoRead } from "react-icons/go";

import { useDeleteAllMessages, useMarkAllAsRead } from "@/hooks/message/message";
import { toastSuccess, toastError } from "@/lib/toast";

const MoreDropdownMenu: React.FC = () => {
    const deleteAll = useDeleteAllMessages();
    const markAllRead = useMarkAllAsRead();

    const items: MenuProps["items"] = [
        {
            key: "markAll",
            label: (
                <div className="flex items-center gap-2">
                    <GoRead className="text-brandGray" />
                    <span>Mark all as read</span>
                </div>
            ),
            onClick: () =>
                markAllRead.mutate(undefined, {
                    onSuccess: () => toastSuccess("All messages marked as read"),
                    onError: () => toastError("Could not mark all as read"),
                }),
        },
        {
            key: "deleteAll",
            label: (
                <div className="flex items-center gap-2">
                    <AiOutlineDelete className="text-brandGray" />
                    <span>Delete all</span>
                </div>
            ),
            onClick: () =>
                deleteAll.mutate(undefined, {
                    onSuccess: () => toastSuccess("All messages deleted"),
                    onError: () => toastError("Could not delete all messages"),
                }),
        },
    ];

    return (
        <Dropdown menu={{ items }} trigger={["click"]}>
            <button className="text-brandGray text-[2rem] hover:bg-gray-100 rounded-full p-1">
                <MdOutlineMoreVert />
            </button>
        </Dropdown>
    );
};

export default MoreDropdownMenu;
