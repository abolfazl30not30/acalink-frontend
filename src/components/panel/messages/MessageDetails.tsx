/* -----------------------------------------------------------
   src/components/panel/messages/MessageDetails.tsx
   ----------------------------------------------------------- */
"use client";

import React, {useState} from "react";
import {Avatar, Button, Empty, Spin, Tooltip,} from "antd";
import {UserOutlined} from "@ant-design/icons";
import {AiOutlineDelete} from "react-icons/ai";
import { MdOutlineReply,} from "react-icons/md";
import {GoStar, GoStarFill} from "react-icons/go";
import {FaFileLines} from "react-icons/fa6";

import {useDeleteMessage, useGetThread, useStarMessage,} from "@/hooks/message/message";
import ReplyMessageModal from "./ReplyMessageModal";
import ConfirmModal from "@/components/common/ConfirmModal";
import {toastError, toastSuccess} from "@/lib/toast";

interface Props {
    ticketId: string | number;
}

const profAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=professor&backgroundColor=0A66C2&fontColor=ffffff";
const stuAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=you&backgroundColor=FFB703&fontColor=ffffff";

const MessageDetails: React.FC<Props> = ({ticketId}) => {
    const {data: thread, isLoading, refetch} = useGetThread(String(ticketId));
    const root = thread?.[0];

    /* mutations */
    const star = useStarMessage();
    const del = useDeleteMessage();

    /* local state */
    const [replyOpen, setReplyOpen] = useState(false);
    const [deleteModalVisible, setDeleteModalVisible] = useState(false);
    const [selectedMessageId, setSelectedMessageId] = useState<number | null>(null);

    /* handlers */
    const handleStar = (id: number, starred: boolean) =>
        star.mutate(id, {
            onSuccess: () => {
                toastSuccess(starred ? "Un-starred" : "Starred");
                refetch();
            },
            onError: () => toastError("Could not update"),
        });

    const handleDelete = (id: number) =>
        del.mutate(id, {
            onSuccess: () => {
                toastSuccess("Deleted");
                refetch();
            },
            onError: () => toastError("Could not delete"),
        });

    /* -------- loading -------- */
    if (isLoading)
        return (
            <div className="flex justify-center py-16">
                <Spin size="large"/>
            </div>
        );

    /* -------- empty view -------- */
    if (!thread || thread.length === 0)
        return (
            <Empty
                description="No messages yet"
                className="py-20"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
        );

    /* -------- main render -------- */
    return (
        <>
            {/* messages list */}
            {thread.map((msg) => {
                const isProf = msg.senderType === 1;
                return (
                    <div key={msg.messageId} className="flex flex-col md:flex-row gap-4 mb-8">
                        <Avatar
                            size={48}
                            src={isProf ? profAvatar : stuAvatar}
                            icon={!isProf ? <UserOutlined/> : undefined}
                            className="flex-shrink-0"
                        />

                        <div className="flex-1">
                            {/* header */}
                            <div className="flex justify-between items-center">
                                <h4 className="font-semibold text-brandBlack">
                                    {isProf ? msg.senderName : "You"}
                                </h4>
                                <div className="flex items-center gap-2 text-gray-500"><span className="text-xs flex items-center gap-1">{new Date(msg.creationDateTime).toLocaleString()}</span>
                                    {/* star */}
                                    <Tooltip title={msg.isStarred ? "Un-star" : "Star"}>
                                        <Button
                                            type="text"
                                            icon={
                                                msg.isStarred ? (
                                                    <GoStarFill className="text-lg !text-yellow-400"/>
                                                ) : (
                                                    <GoStar className="text-lg !text-brandGray"/>
                                                )
                                            }
                                            onClick={() => handleStar(msg.messageId, msg.isStarred)}
                                        />
                                    </Tooltip>

                                    {/* delete */}
                                    <Tooltip title="Delete">
                                        <Button
                                            type="text"
                                            danger
                                            icon={<AiOutlineDelete className="text-lg"/>}
                                            onClick={() => {
                                                setSelectedMessageId(msg.messageId);
                                                setDeleteModalVisible(true);
                                            }}
                                        />
                                    </Tooltip>
                                </div>
                            </div>

                            {/* content */}
                            <div
                                className={`mt-2 rounded-lg px-2 md:px-6 py-4 ${
                                    isProf ? "bg-transparent" : "bg-gray-50 border"
                                }`}
                            >
                                <p className="whitespace-pre-line text-brandGray-darkest">
                                    {msg.content}
                                </p>

                                {msg.file && (
                                    <div
                                        className="mt-5 bg-white w-full md:w-1/2 border rounded py-2 px-3 flex items-center gap-5">
                                        <FaFileLines
                                            className="text-brandBlue-darkest text-3xl bg-[#F5F9FC] rounded p-2"/>
                                        <a
                                            href={msg.file}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-brandBlue-darkest font-medium"
                                        >
                                            {msg.file.split("/").pop() || "Attachment"}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}

            {/* footer (reply button) */}

            <div className="flex justify-end">
                <Button
                    onClick={() => setReplyOpen(true)}
                    type="primary"
                    className="!px-7 !rounded-lg !bg-transparent !border-brandBlue-darkest
                       !text-brandBlue-darkest hover:!bg-brandBlue-darkest hover:!text-white font-bold"
                >
                    <MdOutlineReply/>
                    Reply
                </Button>
            </div>

            {replyOpen && (
                <ReplyMessageModal
                    ticketId={root!.threadId}
                    open={replyOpen}
                    onClose={() => setReplyOpen(false)}
                />
            )}

            {/* delete confirm */}
            <ConfirmModal
                visible={deleteModalVisible}
                title="Delete message?"
                content="Are you sure you want to delete this message?"
                okText="Delete"
                cancelText="Cancel"
                onConfirm={() => {
                    if (selectedMessageId !== null) handleDelete(selectedMessageId);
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
};

export default MessageDetails;
