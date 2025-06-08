/* ----------------------------------------------------------
   src/components/panel/messages/MessagesPage.tsx
   ---------------------------------------------------------- */
"use client";

import React, { useMemo, useState } from "react";
import {
    Input,
    Table,
    Dropdown,
    Spin,
    Tooltip,
    Popconfirm,
} from "antd";
import { DownOutlined } from "@ant-design/icons";
import {
    GoRead,
    GoDotFill,
    GoStar,
    GoStarFill,
} from "react-icons/go";
import { AiOutlineDelete } from "react-icons/ai";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { useRouter } from "next/navigation";
import type { ColumnsType } from "antd/es/table";
import type { Ticket, TicketMode } from "@/types/types";

import { useGetTicketSearchModes } from "@/hooks/ticket/useGetTicketSearchModes";
import { useGetTickets }          from "@/hooks/ticket/useGetTickets";
import { useStarTicket }          from "@/hooks/ticket/useStarTicket";
import { useDeleteTicket }        from "@/hooks/ticket/useDeleteTicket";
import {toastError} from "@/lib/toast";
import MoreDropdownMenu from "@/components/panel/messages/MoreDropdownMenu";
import type { GetProps } from 'antd';


const { Search } = Input;
type SearchProps = GetProps<typeof Input.Search>;
export default function MessagesPage() {
    /* ───────── state ───────── */
    const [mode,   setMode]   = useState<TicketMode | null>(null);
    const [search, setSearch] = useState("");
    const [page,   setPage]   = useState(1);
    const pageSize = 10;

    /* ───────── queries ─────── */
    const { data: modes }   = useGetTicketSearchModes();
    const router            = useRouter();
    const { data :rawTickets, isLoading } = useGetTickets({
        pageSize,
        pageNumber: page,
        message: search || undefined,
        mode:    mode?.ticketSearchModeId,
    });
    const tickets: Ticket[] = Array.isArray(rawTickets) ? rawTickets : [];
    /* actions */
    const star = useStarTicket();
    const del  = useDeleteTicket();

    /* dropdown menu list */
    const menuItems = useMemo(
        () => (modes ?? []).map((m) => ({
            key: String(m.ticketSearchModeId),
            label: m.name,
        })),
        [modes]
    );

    const onMenuClick = ({ key }: { key: string }) => {
        const sel = modes?.find((m) => String(m.ticketSearchModeId) === key);
        setMode(sel ?? null);
        setPage(1);
    };
    const onSearch: SearchProps["onSearch"] = (value) => {
        setSearch(value.trim());
        setPage(1);
    }

    /* ───────── table columns ───────── */
    const columns: ColumnsType<Ticket> = [
        {
            title: "Professor",
            dataIndex: "professorName",
            key: "prof",
            render: (txt, rec) => (
                <div className="flex items-center gap-2">
                    {!rec.isRead && <GoDotFill className="text-brandBlue-darkest" />}
                    <span className={!rec.isRead ? "text-brandBlack" : "text-brandGray-darkest"}>
            {txt}
          </span>
                </div>
            ),
        },
        {
            title: "Last message",
            dataIndex: "lastReplyMessage",
            key: "msg",
            render: (txt) => (
                <span className="text-brandGray-darkest line-clamp-1">{txt}</span>
            ),
        },
        {
            title: "Date",
            dataIndex: "creationDateTime",
            key: "date",
            render: (txt) => (
                <span className="text-brandGray-darkest">
          {new Date(txt).toLocaleString()}
        </span>
            ),
            sorter: (a, b) =>
                new Date(a.creationDateTime).getTime() -
                new Date(b.creationDateTime).getTime(),
        },
        {
            title: "Action",
            key: "act",
            render: (_, rec) => (
                <div className="flex gap-3">
                    {/* star / un-star */}
                    <Tooltip title={rec.isStarred ? "Unstar" : "Star"}>
                        <button
                            onClick={() =>
                                star.mutate(rec.ticketId, {
                                    onError: () => toastError("Could not update"),
                                })
                            }
                            className="text-lg text-brandGray-light hover:text-yellow-400"
                        >
                            {rec.isStarred ? (
                                <GoStarFill className="text-yellow-400" />
                            ) : (
                                <GoStar />
                            )}
                        </button>
                    </Tooltip>

                    {/* delete with confirmation */}
                    <Popconfirm
                        title="Delete message?"
                        placement="topRight"
                        okText="Delete"
                        okType="danger"
                        onConfirm={() =>
                            del.mutate(rec.ticketId, {
                                onError: () => toastError("Could not delete"),
                            })
                        }>
                        <Tooltip title="Delete">
                            <button className="text-lg text-brandGray-light hover:text-brandRed">
                                <AiOutlineDelete />
                            </button>
                        </Tooltip>
                    </Popconfirm>

                    {/* read / unread → go to detail */}
                    <Tooltip title="Open conversation">
                        <button
                            onClick={() => router.push(`/panel/messages/${rec.ticketId}`)}
                            className="text-lg text-brandGray-light hover:text-brandBlue"
                        >
                            {rec.isRead ? <GoRead /> : <MdOutlineMarkEmailUnread />}
                        </button>
                    </Tooltip>
                </div>
            ),
        },
    ];

    /* ───────── render ───────── */
    if (isLoading)
        return (
            <div className="flex justify-center py-12">
                <Spin size="large" />
            </div>
        );

    return (
        <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <Dropdown
                    menu={{ items: menuItems, selectable: true, onClick: onMenuClick }}
                    trigger={["click"]}
                    disabled={!modes}
                >
                    <span className="text-brandBlue-darkest text-lg cursor-pointer flex items-center">{mode?.name ?? "Inbox"} <DownOutlined className="ml-1" /></span>
                </Dropdown>


                <div className="flex gap-3">
                    <div className="w-full md:w-64">
                        <Search
                            allowClear
                            placeholder="Search messages..."
                            defaultValue={search}
                            onSearch={onSearch}
                            className="w-full md:w-64"
                        />
                    </div>
                    <div>
                        <MoreDropdownMenu/>
                    </div>
                </div>


            </div>

            <Table<Ticket>
                columns={columns}
                dataSource={tickets}
                rowKey="ticketId"
                pagination={{
                    current: page,
                    pageSize,
                    onChange: p => setPage(p),
                    hideOnSinglePage: true,
                }}
                rowClassName={r => (!r.isRead ? "bg-blue-50" : "")}
                scroll={{ x: true }}
            />
        </>
    );
}
