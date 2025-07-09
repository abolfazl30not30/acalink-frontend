/* ----------------------------------------------------------
   src/components/panel/messages/MessagesPage.tsx
   ---------------------------------------------------------- */
"use client";

import React, { useMemo, useState, useEffect } from "react";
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

import type {
    ColumnsType,
    TablePaginationConfig,
    SorterResult,
} from "antd/es/table/interface";

import type { MessageSummary } from "@/types/types";

import {
    useGetMessageSearchModes,
    useGetAllMessages,
    useStarMessage,
    useDeleteMessage,
} from "@/hooks/message/message";
import { toastError } from "@/lib/toast";
import MoreDropdownMenu from "@/components/panel/messages/MoreDropdownMenu";

const { Search } = Input;

export default function MessagesPage() {
    /* ───────── state ───────── */
    const [modeId, setModeId] = useState<number | null>(null);
    const [search, setSearch] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [sortByDesc, setSortByDesc] = useState<boolean>(true);
    const pageSize = 10;

    /* ───────── queries ───────── */
    const { data: modes, isLoading: modesLoading } = useGetMessageSearchModes();
    const router = useRouter();

    useEffect(() => {
        if (!modesLoading && modes && modeId === null) {
            setModeId(modes[0].messageSearchModeId);
        }
    }, [modesLoading, modes, modeId]);

    const { data: rawMessages, isLoading: msgsLoading } = useGetAllMessages({
        Content: search || undefined,
        Mode: modeId ?? undefined,
        SortByDesc: sortByDesc,
        pageSize,
        pageNumber: page,
    });
    const messages: MessageSummary[] = rawMessages ?? [];

    const star = useStarMessage();
    const del = useDeleteMessage();

    const menuItems = useMemo(
        () =>
            (modes ?? []).map((m) => ({
                key: String(m.messageSearchModeId),
                label: m.name,
            })),
        [modes],
    );

    const onMenuClick = ({ key }: { key: string }) => {
        setModeId(Number(key));
        setPage(1);
    };

    const onSearch = (value: string) => {
        setSearch(value.trim());
        setPage(1);
    };

    /* ───────── table columns ───────── */
    const columns: ColumnsType<MessageSummary> = [
        {
            title: "From",
            dataIndex: "senderName",
            key: "sender",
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
            title: "Message",
            dataIndex: "content",
            key: "content",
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
            sorter: true,
        },
        {
            title: "Action",
            key: "action",
            render: (_, rec) => (
                <div className="flex gap-3">
                    <Tooltip title={rec.isStarred ? "Unstar" : "Star"}>
                        <button
                            onClick={() =>
                                star.mutate(rec.messageId, {
                                    onError: () => toastError("Could not update"),
                                })
                            }
                            className="text-lg text-brandGray-light hover:text-yellow-400"
                        >
                            {rec.isStarred ? <GoStarFill className="text-yellow-400" /> : <GoStar />}
                        </button>
                    </Tooltip>

                    <Popconfirm
                        title="Delete message?"
                        placement="topRight"
                        okText="Delete"
                        okType="danger"
                        onConfirm={() =>
                            del.mutate(rec.messageId, {
                                onError: () => toastError("Could not delete"),
                            })
                        }
                    >
                        <Tooltip title="Delete">
                            <button className="text-lg text-brandGray-light hover:text-brandRed">
                                <AiOutlineDelete />
                            </button>
                        </Tooltip>
                    </Popconfirm>

                    <Tooltip title="Open conversation">
                        <button
                            onClick={() => router.push(`/panel/messages/${rec.threadId}`)}
                            className="text-lg text-brandGray-light hover:text-brandBlue"
                        >
                            {rec.isRead ? <GoRead /> : <MdOutlineMarkEmailUnread />}
                        </button>
                    </Tooltip>
                </div>
            ),
        },
    ];

    /* ───────── table change ───────── */
    const handleTableChange = (
        pagination: TablePaginationConfig,
        _filters: any,
        sorter: SorterResult<MessageSummary> | SorterResult<MessageSummary>[],
    ) => {
        if (!Array.isArray(sorter) && sorter.order) {
            setSortByDesc(sorter.order === "descend");
        }
        if (pagination.current) {
            setPage(pagination.current);
        }
    };

    /* ───────── render ───────── */
    if (modesLoading || msgsLoading || modeId === null) {
        return (
            <div className="flex justify-center py-12">
                <Spin size="large" />
            </div>
        );
    }

    const currentMode = modes!.find((m) => m.messageSearchModeId === modeId);

    return (
        <>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <Dropdown
                    menu={{ items: menuItems, selectable: true, onClick: onMenuClick }}
                    trigger={["click"]}
                >
          <span className="text-brandBlue-darkest text-lg cursor-pointer flex items-center">
            {currentMode?.name} <DownOutlined className="ml-1" />
          </span>
                </Dropdown>

                <div className="flex gap-3">
                    <Search
                        allowClear
                        placeholder="Search messages..."
                        defaultValue={search}
                        onSearch={onSearch}
                        className="w-full md:w-64"
                    />
                    <MoreDropdownMenu />
                </div>
            </div>

            <Table<MessageSummary>
                columns={columns}
                dataSource={messages}
                rowKey="messageId"
                pagination={{
                    current: page,
                    pageSize,
                    onChange: (p) => setPage(p),
                    hideOnSinglePage: true,
                }}
                onChange={handleTableChange}
                rowClassName={(r) => (!r.isRead ? "bg-blue-50" : "")}
                scroll={{ x: true }}
            />
        </>
    );
}
