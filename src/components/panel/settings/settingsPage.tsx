"use client";
import React from "react";
import {Button, Divider, Form, Radio, Switch, Table} from "antd";

const SettingsPage = () => {
    const notificationsData = [
        {
            key: '1',
            feature: 'Recommended positions',
            notifications: true,
            email: true,
        },
        {
            key: '2',
            feature: 'Messages from professors',
            notifications: true,
            email: true,
        },
    ];

    const notificationsColumns = [
        {
            title: 'Feature',
            dataIndex: 'feature',
            key: 'feature',
            className: '!text-brandGray-darkest text-base !text-center',
        },
        {
            title: 'Notifications',
            dataIndex: 'notifications',
            key: 'notifications',
            className: "!text-brandGray-darkest text-base !text-center",
            render: (checked: boolean) => (
                <Form.Item name="notifications" valuePropName="checked">
                    <Switch
                        checked={checked}
                        className="bg-brandGray-light"
                    />
                </Form.Item>
            ),
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
            className: "!text-brandGray-darkest text-base !text-center",
            render: (checked: boolean) => (
                <div className="flex justify-center items-center">
                    <Form.Item name="email" valuePropName="checked">
                        <Switch
                            checked={checked}
                            className="bg-brandGray-light"
                        />
                    </Form.Item>
                </div>
            ),
        },
    ];

    return (
        <div>
            {/* Email Section */}
            <div className="mb-8">
                <h2 className="text-brandBlue text-xl font-semibold mb-2">
                    fatemeh.behzadppoor79@gmail.com
                </h2>
            </div>

            {/* Notifications Section */}
            <div className="mb-8">
                <h3 className="text-brandBlack text-lg font-medium mb-4">Notifications</h3>
                <div className="space-y-4">
                    <div className="flex flex-col gap-4">
                        <span className="text-brandGray">Manage communication and notifications:</span>
                        <div className="flex justify-center">
                            <div className="w-4/5">
                                <Table
                                    size="small"
                                    dataSource={notificationsData}
                                    columns={notificationsColumns}
                                    pagination={false}
                                    bordered
                                    className=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Divider className="!border-brandGray-lightest"/>

            {/* Privacy Settings */}
            <div className="mb-8">
                <h3 className="text-brandBlack text-lg font-medium mb-4">Privacy settings</h3>
                <p className="text-brandGray mb-4">Profile visibility:</p>
                <Form.Item>
                    <Radio.Group className="flex flex-col gap-3">
                        <Radio value="public" className="text-brandBlack">
                            Public to professors
                        </Radio>
                        <Radio value="private" className="text-brandBlack">
                            Private
                        </Radio>
                    </Radio.Group>
                </Form.Item>
            </div>

            <Divider className="!border-brandGray-lightest"/>

            {/* Account Section */}
            <div className="mb-8">
                <h3 className="text-brandBlack text-lg font-medium mb-6">Account</h3>
                <div className="flex flex-row gap-4">
                    <Button
                        danger
                        className="!py-4 !px-10 !text-brandRed !border-brandRed hover:!border-red-600 hover:!text-red-700">
                        Delete account
                    </Button>
                    <Button
                        className="!py-4 !px-10"
                        color="primary" variant="outlined"
                    >
                        Set password
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;