/* -----------------------------------------------------------
   src/components/panel/messages/ReplyMessageModal.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useEffect, useState } from "react";
import { Modal, Input, Upload, Button } from "antd";
import { UploadOutlined, CloseOutlined } from "@ant-design/icons";
import type { RcFile, UploadFile } from "antd/es/upload/interface";

import {Controller, type SubmitHandler, useForm} from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useReplyTicket } from "@/hooks/ticket/useReplyTicket";
import { toastError, toastSuccess } from "@/lib/toast";


interface FormShape {
    message?: string;
    attachment?: File | null;
}


const schema = yup.object({
        message: yup.string().trim(),
        attachment: yup
            .mixed<File>()
            .nullable()
            .test(
                "required-if-no-message",
                "Enter a message or attach a file",
                function (v) {
                    const { message } = this.parent as FormShape;
                    return (message && message.trim().length > 0) || !!v;
                }
            )
            .notRequired(),
    })
    .required();

type FormValues = yup.InferType<typeof schema>;

interface Props {
    ticketId: number;
    open: boolean;
    onClose: () => void;
}


const ReplyMessageModal: React.FC<Props> = ({ ticketId, open, onClose }) => {

    const {
        control,
        handleSubmit,
        setValue,
        reset,
        formState: { isValid, errors },
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: { message: "", attachment: null },
        mode: "onChange",
    });


    const [fileList, setFileList] = useState<UploadFile[]>([]);


    useEffect(() => {
        if (!open) {
            reset();
            setFileList([]);
        }
    }, [open, reset]);


    const beforeUpload = (f: RcFile) => {
        const okTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        if (!okTypes.includes(f.type)) {
            toastError("Only DOC, DOCX or PDF files are allowed.");
            return Upload.LIST_IGNORE;
        }
        if (f.size / 1024 / 1024 >= 2) {
            toastError("File must be smaller than 2 MB.");
            return Upload.LIST_IGNORE;
        }

        setValue("attachment", f, { shouldValidate: true });
        setFileList([{ uid: f.uid, name: f.name }]);
        return false; // block auto‐upload
    };

    const onRemove = () => {
        setFileList([]);
        setValue("attachment", null, { shouldValidate: true });
        return true;
    };

    /* mutation */
    const reply = useReplyTicket(ticketId);

    /* submit */
    const onSubmit: SubmitHandler<FormValues> = (vals) => {
        const fd = new FormData();
        fd.append("TicketId", String(ticketId));
        if (vals.message) fd.append("Message", vals.message);
        if (vals.attachment) fd.append("File", vals.attachment);

        reply.mutate(fd, {
            onSuccess: () => {
                toastSuccess("Reply sent");
                onClose();
            },
            onError: () => toastError("Could not send reply"),
        });
    };

    /* ───────────────── UI ───────────────── */
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            destroyOnClose
            width={520}
            title={<span className="font-semibold">Reply message</span>}
            closeIcon={<CloseOutlined />}
        >
            {/* message textarea */}
            <Controller
                name="message"
                control={control}
                render={({ field }) => (
                    <Input.TextArea
                        {...field}
                        rows={5}
                        variant="filled"
                        placeholder="Message"
                        className="resize-none mb-2"
                    />
                )}
            />
            {errors.message && (
                <p className="text-red-500 text-sm mb-4">{errors.message.message}</p>
            )}

            {/* attachment upload */}
            <div className="my-10 flex items-center gap-2">
                <Upload
                    beforeUpload={beforeUpload}
                    onRemove={onRemove}
                    fileList={fileList}
                    maxCount={1}
                    accept=".doc,.docx,.pdf"
                    showUploadList
                >
                    <Button icon={<UploadOutlined />}>Upload file</Button>
                </Upload>
                <span className="hidden sm:inline-block text-sm text-gray-400">
          DOC, DOCX, PDF (max&nbsp;2&nbsp;MB)
        </span>
            </div>
            {errors.attachment && (
                /* shift text up because of margin on the upload row */
                <p className="text-red-500 text-sm -mt-8 mb-6">
                    {errors.attachment.message}
                </p>
            )}

            {/* footer actions */}
            <div className="flex justify-center gap-6">
                <Button onClick={onClose}>Cancel</Button>
                <Button
                    type="primary"
                    disabled={!isValid || reply.isPending}
                    loading={reply.isPending}
                    onClick={handleSubmit(onSubmit)}
                >
                    Send
                </Button>
            </div>
        </Modal>
    );
};

export default ReplyMessageModal;
