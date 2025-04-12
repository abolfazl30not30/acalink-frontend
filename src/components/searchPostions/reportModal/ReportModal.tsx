"use client";
import React from "react";
import { Button, Modal, Radio, Form, Input } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

interface ReportModalProps {
    isModalOpen: boolean;
    setIsModalOpen: (value: boolean) => void;
    onClose?: () => void;
}

const schema = yup.object().shape({
    reason: yup.string().required("Please select a reason"),
    explanation: yup.string().optional(),
});

type FormValues = yup.InferType<typeof schema>;

const ReportModal = ({ isModalOpen, setIsModalOpen }: ReportModalProps) => {
    const { control, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            reason: "other", // Set "Other" as default
            explanation: "",
        },
    });

    const handleCancel = () => {
        setIsModalOpen(false);
        reset();
    };

    const onSubmit = (data: FormValues) => {
        console.log(data);
        handleCancel();
    };

    return (
        <Modal
            title="Report this position"
            open={isModalOpen}
            onCancel={handleCancel}
            footer={null}
            centered
            className="!p-5 !rounded-xl [&_.ant-modal-title]:!text-brandBlue-darkest [&_.ant-modal-title]:!text-xl"
        >
            <form onSubmit={handleSubmit(onSubmit)} className="pb-5 px-10 space-y-4 mt-6">
                <Form.Item
                    validateStatus={errors.reason ? "error" : ""}
                    help={errors.reason?.message}
                >
                    <p className="mb-5 text-lg text-brandBlack">Why?</p>
                    <Controller
                        name="reason"
                        control={control}
                        render={({ field }) => (
                            <Radio.Group
                                {...field}
                                className="!flex !flex-col !gap-3 !text-lg"
                            >
                                    <Radio className="!text-base !text-brandGray-darkest" value="spam">It’s spam or a scam</Radio>
                                    <Radio className="!text-base !text-brandGray-darkest" value="discriminatory">
                                        It’s discriminatory or offensive
                                    </Radio>
                                    <Radio className="!text-base !text-brandGray-darkest" value="inaccurate">
                                        Position details are inaccurate
                                    </Radio>
                                    <Radio className="!text-base !text-brandGray-darkest" value="other">Other</Radio>
                            </Radio.Group>
                        )}
                    />
                </Form.Item>

                <Form.Item>
                    <p className="mb-5 text-lg text-brandBlack">Further explanation (optional)</p>
                    <Controller
                        name="explanation"
                        control={control}
                        render={({ field }) => (
                            <Input.TextArea
                                {...field}
                                variant="filled"
                                rows={5}
                                placeholder="Explanation"
                            />
                        )}
                    />
                </Form.Item>

                <div className="mt-5 w-full">
                    <Button
                        className="w-full"
                        type="primary"
                        htmlType="submit"
                    >
                        Submit
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default ReportModal;