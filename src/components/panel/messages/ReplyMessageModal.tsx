/* -----------------------------------------------------------
   src/components/panel/messages/ReplyMessageModal.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useEffect, useState } from "react";
import { Modal, Input, Upload, Button } from "antd";
import { UploadOutlined, CloseOutlined } from "@ant-design/icons";
import type { RcFile, UploadFile } from "antd/es/upload/interface";

import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useSendMessage } from "@/hooks/message/message";
import { toastError, toastSuccess } from "@/lib/toast";
import UploadFilePreview from "@/components/common/UploadFilePreview";

interface FormShape {
    message?: string;
    attachment?: File | null;
}

const schema = yup
    .object({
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
    ticketId: string | number;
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

    const send = useSendMessage();

    const onSubmit: SubmitHandler<FormValues> = (vals) => {
        const fd = new FormData();
        fd.append("ThreadId", String(ticketId));
        if (vals.message) fd.append("Content", vals.message);
        if (vals.attachment) fd.append("File", vals.attachment);

        send.mutate(
            { formData: fd },
            {
                onSuccess: () => {
                    toastSuccess("Reply sent");
                    onClose();
                },
                onError: () => toastError("Could not send reply"),
            }
        );
    };

    const beforeUpload = (file: RcFile) => {
        const okTypes = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];
        if (!okTypes.includes(file.type)) {
            toastError("Only DOC, DOCX or PDF files are allowed.");
            return Upload.LIST_IGNORE;
        }
        if (file.size / 1024 / 1024 >= 2) {
            toastError("File must be smaller than 2 MB.");
            return Upload.LIST_IGNORE;
        }
        setValue("attachment", file, { shouldValidate: true });
        setFileList([{ uid: file.uid, name: file.name }]);
        return false;
    };

    const onRemove = () => {
        setFileList([]);
        setValue("attachment", null, { shouldValidate: true });
        return true;
    };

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
            <div className="p-4">
                <Controller
                    name="message"
                    control={control}
                    render={({ field }) => (
                        <Input.TextArea
                            {...field}
                            variant="filled"
                            rows={5}
                            placeholder="Message"
                            className="resize-none mb-2"
                        />
                    )}
                />
                {errors.message && (
                    <p className="text-red-500 text-sm mb-4">{errors.message.message}</p>
                )}

                <div className="px-5 my-10">
                    {fileList.length === 0 ? (
                        <div className="">
                            <div className="flex items-center gap-2">
                                <Upload
                                    beforeUpload={beforeUpload}
                                    onRemove={onRemove}
                                    fileList={fileList}
                                    maxCount={1}
                                    accept=".doc,.docx,.pdf"
                                    showUploadList={false}
                                >
                                    <Button className="!text-brandBlue-darkest !border-1 !border-brandBlue-darkest hover:!bg-brandBlue-darkest hover:!text-white" icon={<UploadOutlined />}>Upload file</Button>
                                </Upload>
                                <span className="hidden sm:inline-block text-sm text-gray-400">DOC, DOCX, PDF (max 2 MB)</span>
                            </div>
                            {errors.attachment && (
                                <p className="text-red-500 text-sm mt-2 ">
                                    {errors.attachment.message}
                                </p>
                            )}
                        </div>
                    ) : (
                        <UploadFilePreview name={fileList[0].name} onRemove={onRemove} />
                    )}
                </div>


                <div className="flex justify-center gap-6">
                    <Button onClick={onClose}>Cancel</Button>
                    <Button
                        type="primary"
                        disabled={!isValid || send.isPending}
                        loading={send.isPending}
                        onClick={handleSubmit(onSubmit)}
                    >
                        Send
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ReplyMessageModal;
