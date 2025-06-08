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
    StarOutlined,
    StarFilled,
    DeleteOutlined,
    MailOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { MdOutlineAttachFile } from "react-icons/md";
import { useRouter } from "next/navigation";

import { useGetTicket }     from "@/hooks/ticket/useGetTicket";
import { useStarTicket }    from "@/hooks/ticket/useStarTicket";
import { useDeleteTicket }  from "@/hooks/ticket/useDeleteTicket";
import ReplyMessageModal    from "./ReplyMessageModal";
import { toastError, toastSuccess } from "@/lib/toast";

interface Props {
    ticketId: string | number;
}

const profAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=professor&backgroundColor=0A66C2&fontColor=ffffff";
const stuAvatar =
    "https://api.dicebear.com/7.x/initials/svg?seed=you&backgroundColor=FFB703&fontColor=ffffff";

const MessageDetails: React.FC<Props> = ({ ticketId }) => {
    const router = useRouter();

    /* main query */
    const {
        data: ticket,
        isLoading,
        refetch,
    } = useGetTicket(ticketId);

    /* mutations */
    const star = useStarTicket();
    const del  = useDeleteTicket();

    /* reply modal */
    const [replyOpen, setReplyOpen] = useState(false);

    /* make a ready-to-render thread */
    const thread = useMemo(() => {
        if (!ticket) return [];
        return (ticket.ticketReplyResults ?? []).map((r, idx) => {
            const isProf = !!r.professorId;
            return (
                <div
                    key={idx}
                    className={`flex ${isProf ? "flex-row" : "flex-row-reverse"} gap-4 mb-8`}
                >
                    <Avatar
                        size={48}
                        src={isProf ? profAvatar : stuAvatar}
                        icon={!isProf && <UserOutlined />}
                        className="flex-shrink-0"
                    />

                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <h4 className="font-semibold text-brandBlack">
                                {isProf ? ticket.professorName : "You"}
                            </h4>
                        </div>

                        <div
                            className={`mt-2 rounded-lg px-6 py-4 ${
                                isProf ? "bg-transparent" : "bg-gray-50 border"
                            }`}
                        >
                            <p className="whitespace-pre-line text-brandGray-darkest">
                                {r.message}
                            </p>

                            {r.file && (
                                <a
                                    href={r.file}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 text-brandBlue-darkest font-medium"
                                >
                                    <MdOutlineAttachFile /> {r.file.split("/").pop() || "Attachment"}
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            );
        });
    }, [ticket]);

    /* loading */
    if (isLoading || !ticket) {
        return (
            <div className="flex justify-center py-16">
                <Spin size="large" />
            </div>
        );
    }

    /* helpers */
    const handleStar = () =>
        star.mutate(ticket.ticketId, {
            onSuccess: () => {
                toastSuccess(ticket.isStarred ? "Un-starred" : "Starred");
                refetch();
            },
            onError: () => toastError("Could not update"),
        });

    const handleDelete = () =>
        del.mutate(ticket.ticketId, {
            onSuccess: () => {
                toastSuccess("Deleted");
                router.replace("/panel/messages"); // back to list
            },
            onError: () => toastError("Could not delete"),
        });

    return (
        <>
            {/* ─── Ticket header (first message) ─── */}
            <div className="flex items-start">
                <Avatar size={48} icon={<UserOutlined />} className="!mr-4" />

                <div className="flex-1">
                    <div className="flex justify-between">
                        <h3 className="font-semibold text-lg">{ticket.professorName}</h3>

                        <div className="flex items-center gap-4 text-gray-400">
              <span className="text-xs">
                {new Date(ticket.creationDateTime).toLocaleString()}
              </span>

                            {/* star / delete / reply */}
                            <Tooltip title={ticket.isStarred ? "Un-star" : "Star"}>
                                <Button
                                    type="text"
                                    icon={
                                        ticket.isStarred ? (
                                            <StarFilled className="text-yellow-400" />
                                        ) : (
                                            <StarOutlined />
                                        )
                                    }
                                    onClick={handleStar}
                                />
                            </Tooltip>

                            <Popconfirm
                                title="Delete ticket?"
                                okText="Delete"
                                okButtonProps={{ danger: true }}
                                onConfirm={handleDelete}
                            >
                                <Button type="text" danger icon={<DeleteOutlined />} />
                            </Popconfirm>

                            <Tooltip title="Reply">
                                <Button
                                    type="text"
                                    icon={<MailOutlined className="text-brandBlue-darkest" />}
                                    onClick={() => setReplyOpen(true)}
                                    disabled={!ticket.canReply}
                                />
                            </Tooltip>
                        </div>
                    </div>

                    {/* professor first message */}
                    <p className="mt-3 leading-7 text-[0.9rem] text-gray-700">
                        {ticket.lastReplyMessage}
                    </p>
                </div>
            </div>

            <Divider className="my-6" />

            {/* ─── whole conversation thread ─── */}
            {thread}

            {/* ─── footer action ─── */}
            <div className="flex justify-end">
                <Button
                    disabled={!ticket.canReply}
                    onClick={() => setReplyOpen(true)}
                    type="primary"
                    className="!rounded-lg !bg-brandBlue-darkest hover:!bg-brandBlue-dark hover:!text-white"
                >
                    Reply
                </Button>
            </div>

            {/* reply modal */}
            {replyOpen && (
                <ReplyMessageModal
                    ticketId={ticket.ticketId}
                    open={replyOpen}
                    onClose={() => setReplyOpen(false)}
                />
            )}
        </>
    );
};

export default MessageDetails;
