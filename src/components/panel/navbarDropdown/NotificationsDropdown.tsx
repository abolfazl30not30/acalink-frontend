"use client";

import React, {ReactElement} from "react";
import { Badge, Dropdown, MenuProps, Spin, Empty } from "antd";
import {
    IoEye
} from "react-icons/io5";
import { MdLocalFireDepartment } from "react-icons/md";
import { FaCheck, FaBell } from "react-icons/fa";
import { BsFillPersonCheckFill } from "react-icons/bs";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useGetAllNotifications } from "@/hooks/notification/useGetAllNotifications";
import { useDeleteAllNotifications } from "@/hooks/notification/useDeleteAllNotifications";
import { useMarkNotificationAsRead } from "@/hooks/notification/useMarkNotificationAsRead";
import {IoMdPerson} from "react-icons/io";
import {toastError,toastSuccess} from "@/lib/toast";

dayjs.extend(relativeTime);

/* icon helper --------------------------------------------------------- */
const iconByType: Record<number, ReactElement> = {
    0: <IoMdPerson className="text-brandGray-darkest"/>,            // complete profile
    1: <MdLocalFireDepartment className="text-brandOrange"/>, // hot match
    2: <FaCheck className="text-brandGreen"/>,               // submitted
    3: <BsFillPersonCheckFill className="text-brandOrange"/>, // recommended
    4: <IoEye className="text-brandGray-darkest"/>,                 // viewed
};

/* component ----------------------------------------------------------- */
export default function NotificationsDropdown() {
    /* fetch list */
    const { data = [], isLoading } = useGetAllNotifications();
    const unread = data.some((n) => !n.isRead);

    /* actions */
    const delAll  = useDeleteAllNotifications();
    const markOne = useMarkNotificationAsRead();

    /* menu items -------------------------------------------------------- */
    let items: MenuProps["items"];

    if (isLoading) {
        items = [
            {
                key: "loading",
                label: (
                    <div className="flex justify-center py-4">
                        <Spin />
                    </div>
                ),
            },
        ];
    } else if (data.length === 0) {
        /* ─── EMPTY STATE ─── */
        items = [
            {
                key: "header",
                disabled: true,
                label: (
                    <div className="flex justify-between items-center px-4 py-2 border-b">
                        <h3 className="text-brandBlue-darkest font-semibold">Notifications</h3>
                    </div>
                ),
            },
            {
                key: "empty",
                disabled: true,
                label: (
                    <div className="py-6 flex justify-center">
                        <Empty description="You're all caught up!" />
                    </div>
                ),
            },
        ];
    } else {
        /* ─── NORMAL LIST ─── */
        items = [
            {
                key: "header",
                disabled: true,
                label: (
                    <div className="flex justify-between items-center px-4 py-2 border-b">
                        <h3 className="text-brandBlue-darkest font-semibold">Notifications</h3>
                        <button
                            className="text-brandBlue"
                            onClick={() =>
                                delAll.mutate(undefined, {
                                    onSuccess: () => toastSuccess("All notifications deleted"),
                                    onError:   () => toastError("Could not delete notifications"),
                                })
                            }
                        >
                            Delete all
                        </button>
                    </div>
                ),
            },
            ...data.map((n) => ({
                key: String(n.notificationId),
                onClick: () =>
                    !n.isRead &&
                    markOne.mutate(n.notificationId, {
                        onError: () => toastError("Could not mark as read"),
                    }),
                label: (
                    <div className="py-2 px-2 flex gap-3 justify-between">
                        <div className="flex gap-3">
              <span
                  className={`w-8 h-8 flex justify-center items-center  p-2 rounded-full ${
                      n.isRead
                          ? "bg-brandGray-lightest text-brandGray-darkest"
                          : "bg-brandBlue text-white"}`}>{iconByType[n.type] ?? <IoMdPerson />}</span>
                            <div className="flex flex-col">
                                <span className="text-brandDarkGray-light">{n.description}</span>
                            </div>
                        </div>
                        <span className="text-brandGray text-xs">{dayjs(n.creationDateTime).fromNow()}</span>
                    </div>
                ),
            })),
        ];
    }

    /* render ----------------------------------------------------------- */
    return (
        <Dropdown
            menu={{ items }}
            trigger={["click"]}
            overlayClassName="!w-80 shadow-lg max-h-96 overflow-y-auto"
            placement="bottomRight"
            arrow
        >
            <button
                onClick={(e) => e.preventDefault()}
                className="pt-2 px-2 hover:bg-[#F4F8FB]"
            >
                <Badge dot={unread} color="#56A6C9" offset={[-4, 10]}>
                    <FaBell className="text-xl text-brandGray hover:text-brandBlue" />
                </Badge>
            </button>
        </Dropdown>
    );
}
