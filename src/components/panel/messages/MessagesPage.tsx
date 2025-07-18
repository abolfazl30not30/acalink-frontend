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
} from "antd";
import {DownOutlined, SearchOutlined} from "@ant-design/icons";
import {
    GoRead,
    GoDotFill,
    GoStar,
    GoStarFill,
} from "react-icons/go";
import { AiOutlineDelete } from "react-icons/ai";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { useRouter } from "next/navigation";
import ConfirmModal from "@/components/common/ConfirmModal";
import type {
    ColumnsType,
    TablePaginationConfig,
    SorterResult,
} from "antd/es/table/interface";
import Link from "next/link";
import type { MessageSummary } from "@/types/types";

import {
    useGetMessageSearchModes,
    useGetAllMessages,
    useStarMessage,
    useDeleteMessage,
} from "@/hooks/message/message";
import { toastError } from "@/lib/toast";
import MoreDropdownMenu from "@/components/panel/messages/MoreDropdownMenu";
import {useDebounce} from "@/hooks/useDebounce";

export default function MessagesPage() {
    /* ───────── state ───────── */
    const [modeId, setModeId] = useState<number | null>(null);
    const [search, setSearch] = useState<string>("");
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [selectedMessageId, setSelectedMessageId] = useState<number | null>(null);

    const [page, setPage] = useState<number>(1);
    const [sortByDesc, setSortByDesc] = useState<boolean>(true);
    const pageSize = 10;

    const { data: modes, isLoading: modesLoading } = useGetMessageSearchModes();
    const router = useRouter();

    useEffect(() => {
        if (!modesLoading && modes && modeId === null) {
            setModeId(modes[0].messageSearchModeId);
        }
    }, [modesLoading, modes, modeId]);

    const debouncedSearch = useDebounce(search,400)

    const { data: rawMessages, isLoading: msgsLoading } = useGetAllMessages({
        Content: debouncedSearch || undefined,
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

    /* ───────── table columns ───────── */
    const columns: ColumnsType<MessageSummary> = [
        {
            title: "From",
            dataIndex: "senderName",
            key: "sender",
            render: (txt, rec) => (
                <Link href={`/panel/messages/${rec.threadId}`}>
                    <div className="flex items-center gap-2">
                        {!rec.isRead && <GoDotFill className="text-brandBlue-darkest" />}
                        <span className={!rec.isRead ? "text-brandBlack" : "text-brandGray-darkest"}>{txt}</span>
                    </div>
                </Link>
            ),
        },
        {
            title: "Message",
            dataIndex: "content",
            key: "content",
            render: (txt,rec) => (
                <Link href={`/panel/messages/${rec.threadId}`}>
                    <span className="text-brandGray-darkest line-clamp-1">{txt}</span>
                </Link>
            ),
        },
        {
            title: "Date",
            dataIndex: "creationDateTime",
            key: "date",
            render: (txt,rec) => (
                <Link href={`/panel/messages/${rec.threadId}`}>
                    <span className="text-brandGray-darkest">{new Date(txt).toLocaleString()}</span>
                </Link>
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


                    <Tooltip title="Delete">
                        <button
                            onClick={() => {
                                setSelectedMessageId(rec.messageId);
                                setDeleteModalVisible(true);
                            }}
                            className="text-lg text-brandGray-light hover:text-brandRed"
                        >
                            <AiOutlineDelete />
                        </button>
                    </Tooltip>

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


    if (modesLoading  || modeId === null) {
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
                <div className="w-full flex justify-between">
                    <div>
                        <Dropdown
                            menu={{ items: menuItems, selectable: true, onClick: onMenuClick }}
                            trigger={["click"]}
                        ><span className="text-brandBlue-darkest text-lg cursor-pointer flex items-center">{currentMode?.name} <DownOutlined className="ml-1" /></span>
                        </Dropdown>
                    </div>
                    <div className='block md:hidden'>
                        <MoreDropdownMenu />
                    </div>
                </div>
                <div className="w-full md:w-1/2 items-center flex gap-3">
                    <div className="w-full">
                        <Input
                            name="search"
                            placeholder="Search Messeages..."
                            prefix={<SearchOutlined className="text-gray-400" />}
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                            allowClear
                            className="!w-full"
                        />
                    </div>
                    <div className='hidden md:block'>
                        <MoreDropdownMenu />
                    </div>
                </div>
            </div>

            <Table<MessageSummary>
                loading={msgsLoading}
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
            <ConfirmModal
                visible={deleteModalVisible}
                title="Delete message?"
                content="Are you sure you want to delete this message?"
                okText="Delete"
                cancelText="Cancel"
                onConfirm={() => {
                    if (selectedMessageId !== null) {
                        del.mutate(selectedMessageId, {
                            onError: () => toastError("Could not delete"),
                        });
                    }
                    setDeleteModalVisible(false);
                    setSelectedMessageId(null);
                }}
                onCancel={() => {
                    setDeleteModalVisible(false);
                    setSelectedMessageId(null);
                }}
            />
        </>
    );
}
