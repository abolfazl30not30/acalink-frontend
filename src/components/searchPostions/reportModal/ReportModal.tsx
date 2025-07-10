/* -----------------------------------------------------------
   src/components/searchPostions/reportModal/ReportModal.tsx
   ----------------------------------------------------------- */
"use client";

import React, { useEffect } from "react";
import { Button, Modal, Radio, Form, Input, Spin } from "antd";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useGetReportPositionTypes, useReportPosition } from "@/hooks/positions/positions";
import { toastSuccess, toastError } from "@/lib/toast";

interface ReportModalProps {
    positionId:number;
    isModalOpen: boolean;
    setIsModalOpen: (value: boolean) => void;
}

const schema = yup.object().shape({
    reason: yup
        .number()
        .required("Please select a reason"),
    explanation: yup.string().optional(),
});

type FormValues = yup.InferType<typeof schema>;

const ReportModal: React.FC<ReportModalProps> = ({ positionId,isModalOpen, setIsModalOpen }) => {
    const { data: types, isLoading: typesLoading } = useGetReportPositionTypes();
    const reportMutation = useReportPosition();

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormValues>({
        resolver: yupResolver(schema),
        defaultValues: {
            reason: undefined,
            explanation: "",
        },
    });

    const handleCancel = () => {
        setIsModalOpen(false);
        reset();
    };

    const onSubmit = (data: FormValues) => {
        reportMutation.mutate(
            {
                type: data.reason,
                positionId: positionId,
                explanation: data.explanation ?? "",
            },
            {
                onSuccess: () => {
                    toastSuccess("Report submitted");
                    handleCancel();
                },
                onError: () => {
                    toastError("Could not submit report");
                },
            }
        );
    };

    useEffect(() => {
        if (!isModalOpen) {
            reset();
        }
    }, [isModalOpen, reset]);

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
                    {typesLoading ? (
                        <Spin />
                    ) : (
                        <Controller
                            name="reason"
                            control={control}
                            render={({ field }) => (
                                <Radio.Group {...field} className="!flex !flex-col !gap-3">
                                    {types?.map((t) => (
                                        <Radio
                                            key={t.reportPositionTypeId}
                                            className="!text-base !text-brandGray-darkest"
                                            value={t.reportPositionTypeId}
                                        >
                                            {t.name}
                                        </Radio>
                                    ))}
                                </Radio.Group>
                            )}
                        />
                    )}
                </Form.Item>

                <Form.Item>
                    <p className="mb-5 text-[1rem] text-brandBlack">Further explanation (optional)</p>
                    <Controller
                        name="explanation"
                        control={control}
                        render={({ field }) => (
                            <Input.TextArea
                                {...field}
                                rows={5}
                                placeholder="Explanation"
                            />
                        )}
                    />
                </Form.Item>

                <div className="mt-5 w-full">
                    <Button className="w-full" type="primary" htmlType="submit">
                        Submit
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default ReportModal;
