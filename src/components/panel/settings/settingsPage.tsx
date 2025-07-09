"use client";

import React, { useMemo } from "react";
import { Button, Divider, Form, Radio, Switch, Table, Spin } from "antd";
import { useGetSettings }     from "@/hooks/settings/useGetSettings";
import { useUpdateSettings }  from "@/hooks/settings/useUpdateSettings";
import { toastSuccess, toastError } from "@/lib/toast";
import type { SettingsDTO }   from "@/types/types";

export default function SettingsPage() {
    const { data, isLoading }  = useGetSettings();
    const update               = useUpdateSettings();
    const [form]               = Form.useForm<SettingsDTO>();

    /** ─── prepare table rows once data is ready ─── */
    const rows = useMemo(() => {
        if (!data) return [];
        return [
            {
                key : "rec",
                feature : "Recommended positions",
                notifications : data.isRecommendedPositionNotificationEnabled,
                email        : data.isRecommendedPositionEmailEnabled,
            },
            {
                key : "msg",
                feature : "Messages from professors",
                notifications : data.isMessagesFromProfessorsNotificationEnabled,
                email        : data.isMessagesFromProfessorsEmailEnabled,
            },
        ];
    }, [data]);

    /** ─── table definition ─── */
    const cols = [
        {
            title: "Feature",
            dataIndex: "feature",
            key: "feature",
            className: "!text-brandGray-darkest !text-center",
        },
        {
            title: "Notifications",
            dataIndex: "notifications",
            key: "notifications",
            align: "center" as const,
            render: (_: any, r: any) => (
                <Form.Item
                    name={["table", r.key, "notifications"]}
                    valuePropName="checked"
                    noStyle
                >
                    <Switch className="bg-brandGray-light" />
                </Form.Item>
            ),
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            align: "center" as const,
            render: (_: any, r: any) => (
                <Form.Item
                    name={["table", r.key, "email"]}
                    valuePropName="checked"
                    noStyle
                >
                    <Switch className="bg-brandGray-light" />
                </Form.Item>
            ),
        },
    ];

    /** ─── submit → POST then refetch ─── */
    const onFinish = (v: any) => {
        const vals = v as {
            table: {
                rec: { notifications: boolean; email: boolean };
                msg: { notifications: boolean; email: boolean };
            };
            profileVisibility: 0 | 1;
        };

        const body: SettingsDTO = {
            isRecommendedPositionNotificationEnabled:
            vals.table.rec.notifications,
            isRecommendedPositionEmailEnabled: vals.table.rec.email,
            isMessagesFromProfessorsNotificationEnabled:
            vals.table.msg.notifications,
            isMessagesFromProfessorsEmailEnabled: vals.table.msg.email,
            profileVisibility: vals.profileVisibility,
        };

        update.mutate(body, {
            onSuccess: () => toastSuccess("Settings saved"),
            onError  : () => toastError("Could not save settings"),
        });
    };

    if (isLoading || !data)
        return (
            <div className="flex justify-center py-20">
                <Spin size="large" />
            </div>
        );

    return (
        <Form
            form={form}
            initialValues={{
                table: rows.reduce((acc: any, r: any) => {
                    acc[r.key] = {
                        notifications: r.notifications,
                        email: r.email,
                    };
                    return acc;
                }, {}),
                profileVisibility: data.profileVisibility,
            }}
            onFinish={onFinish}
            layout="vertical"
        >
            {/* ───────── Email (read-only) ───────── */}
            <h2 className="text-brandBlue text-xl font-semibold mb-6">
                {/** put your auth email here if available */}
            </h2>

            {/* ───────── Notifications ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Notifications</h3>
            <Table
                dataSource={rows}
                columns={cols}
                pagination={false}
                bordered
                size="small"
                className="md:w-4/5 mx-auto mb-8"
            />

            <Divider className="!border-brandGray-lightest" />

            {/* ───────── Privacy ───────── */}
            <h3 className="text-brandBlack text-lg mb-4">Privacy settings</h3>
            <Form.Item name="profileVisibility">
                <Radio.Group className="flex flex-col gap-3">
                    <Radio value={0}>Public to professors</Radio>
                    <Radio value={1}>Private</Radio>
                </Radio.Group>
            </Form.Item>

            <Divider className="!border-brandGray-lightest" />

            {/* ───────── Save Button ───────── */}
            <Button
                type="primary"
                htmlType="submit"
                loading={update.isPending}
                className="!px-10"
            >
                Save
            </Button>
        </Form>
    );
}
