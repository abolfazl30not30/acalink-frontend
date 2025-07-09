/* -----------------------------------------------------------
   src/components/panel/messages/MessageDetails.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useState, useMemo } from "react";
import {
    Avatar,
    Button,
    Divider,
    Popconfirm,
    Spin,
    Tooltip,
} from "antd";
import {
    UserOutlined,
} from "@ant-design/icons";
import { MdOutlineAttachFile } from "react-icons/md";
import { useRouter } from "next/navigation";

import { useGetThread, useStarMessage, useDeleteMessage } from "@/hooks/message/message";
import ReplyMessageModal from "./ReplyMessageModal";
import { toastError, toastSuccess } from "@/lib/toast";
import {GoStar, GoStarFill} from "react-icons/go";
import {AiOutlineDelete} from "react-icons/ai";

interface Props {
    ticketId: string | number;
}

const profAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=professor&backgroundColor=0A66C2&fontColor=ffffff";
const stuAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=you&backgroundColor=FFB703&fontColor=ffffff";


const MessageDetails: React.FC<Props> = ({ ticketId }) => {

    const router = useRouter();

    const {
        data: thread,
        isLoading,
        refetch,
    } = useGetThread(String(ticketId));

    const root = thread?.[0];

    /* mutations */
    const star = useStarMessage();
    const del = useDeleteMessage();


    const [replyOpen, setReplyOpen] = useState(false);


    const body = useMemo(() => {
        if (!thread) return null;
        return thread.map((r, idx) => {
            const isProf = Boolean(r.professorId);
            return (
                <div
                    key={idx}
                    className={`flex ${isProf ? "flex-row" : "flex-row-reverse"} gap-4 mb-8`}
                >
                    <Avatar
                        size={48}
                        src={isProf ? profAvatar : stuAvatar}
                        icon={!isProf ? <UserOutlined /> : undefined}
                        className="flex-shrink-0"
                    />
                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-brandBlack">
                                {isProf ? root?.senderName : "You"}
                            </h4>
                        </div>
                        <div
                            className={`mt-2 rounded-lg px-6 py-4 ${
                                isProf ? "bg-transparent" : "bg-gray-50 border"
                            }`}
                        >
                            <p className="whitespace-pre-line text-brandGray-darkest">{r.content}</p>
                            {r.file && (
                                <a
                                    href={r.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 text-brandBlue-darkest font-medium"
                                >
                                    <MdOutlineAttachFile />{" "}
                                    {r.file.split("/").pop() || "Attachment"}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            );
        });
    }, [thread, root]);

    if (isLoading || !root) {
        return (
            <div className="flex justify-center py-16">
                <Spin size="large" />
            </div>
        );
    }

    /* handlers */
    const handleStar = () =>
        star.mutate(
            root.messageId,
            {
                onSuccess: () => {
                    toastSuccess(root.isStarred ? "Un-starred" : "Starred");
                    refetch();
                },
                onError: () => toastError("Could not update"),
            },
        );

    const handleDelete = () =>
        del.mutate(
            root.messageId,
            {
                onSuccess: () => {
                    toastSuccess("Deleted");
                    router.replace("/panel/messages");
                },
                onError: () => toastError("Could not delete"),
            },
        );

    return (
        <>
            {/* header */}
            <div className="flex items-start">
                <Avatar size={48} icon={<UserOutlined />} className="!mr-4" />
                <div className="flex-1">
                    <div className="flex justify-between">
                        <h3 className="font-semibold text-lg">{root.senderName}</h3>
                        <div className="flex items-center gap-2 text-gray-500"><span className="text-xs">{new Date(root.creationDateTime).toLocaleString()}</span>
                            <Tooltip title={root.isStarred ? "Un-star" : "Star"}>
                                <Button
                                    type="text"
                                    icon={
                                        root.isStarred ? (
                                            <GoStarFill className="!text-yellow-400 text-lg"/>
                                        ) : (
                                            <GoStar className="text-lg !text-brandGray"/>
                                        )
                                    }
                                    onClick={handleStar}
                                />
                            </Tooltip>
                            <Popconfirm
                                title="Delete message?"
                                okText="Delete"
                                okButtonProps={{ danger: true }}
                                onConfirm={handleDelete}
                            >
                                <Button type="text" danger icon={<AiOutlineDelete className='text-lg' />} />
                            </Popconfirm>
                        </div>
                    </div>
                    <p className="mt-3 leading-7 text-[0.9rem] text-gray-700">
                        {root.content}
                    </p>
                </div>
            </div>

            <Divider className="my-6" />

            {/* conversation */}
            {body}

            {/* footer */}
            <div className="flex justify-end">
                <Button
                    disabled={!root.canReply}
                    onClick={() => setReplyOpen(true)}
                    type="primary"
                    className="!px-7  !rounded-lg !bg-transparent !border-1 !border-brandBlue-darkest !text-brandBlue-darkest hover:!bg-brandBlue-darkest hover:!text-white font-bold"
                >
                    Reply
                </Button>
            </div>

            {/* reply modal */}
            {replyOpen && (
                <ReplyMessageModal
                    ticketId={root.threadId}
                    open={replyOpen}
                    onClose={() => setReplyOpen(false)}
                />
            )}
        </>
    );
};

export default MessageDetails;
