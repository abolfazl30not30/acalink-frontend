"use client"
import { Input, Table, Dropdown } from 'antd';
import { SearchOutlined, DownOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import { GoRead } from "react-icons/go";
import { GoDotFill, GoStar, GoStarFill } from "react-icons/go";
import { AiOutlineDelete } from "react-icons/ai";
import {MdOutlineMarkEmailUnread} from "react-icons/md";
import React, { useState } from 'react';
import MoreDropdownMenu from "@/components/panel/messages/MoreDropdownMenu";
import {MessageDataType} from "@/types/types";



const MessagesPage = () => {
    const [selectedMenu, setSelectedMenu] = useState('inbox');
    const [searchQuery, setSearchQuery] = useState('');

    const initialData: MessageDataType[] = [
        {
            key: '1',
            from: 'Professor Ali Rahimi',
            to: 'me',
            message: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit...',
            date: 'Today 5:49 PM',
            starred: false,
            read: true
        },
        {
            key: '2',
            from: 'Professor Ali Rahimi',
            to: 'me',
            message: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit...',
            date: 'Today 5:49 PM',
            starred: false,
            read: false
        },
        {
            key: '3',
            from: 'Professor Ali Rahimi',
            to: 'me',
            message: 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit...',
            date: 'Today 5:49 PM',
            starred: false,
            read: true
        },
    ];

    const [data, setData] = useState(initialData);

    const handleStarToggle = (key: string) => {
        setData(data.map(item =>
            item.key === key ? { ...item, starred: !item.starred } : item
        ));
    };

    const handleDelete = (key: string) => {
        setData(data.filter(item => item.key !== key));
    };

    const handleToggleReadStatus = (key: string) => {
        setData(data.map(item =>
            item.key === key ? { ...item, read: !item.read } : item
        ));
    };

    const items: MenuProps['items'] = [
        { key: 'inbox', label: 'Inbox' },
        { key: 'sent', label: 'Sent' },
        { key: 'starred', label: 'Starred' },
    ];

    const handleMenuClick: MenuProps['onClick'] = (e) => {
        setSelectedMenu(e.key);
    };

    const filteredData = data.filter(item =>
        item.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.to.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const columns: ColumnsType<MessageDataType> = [
        {
            title: selectedMenu === 'sent' ? 'To' : 'From',
            dataIndex: selectedMenu === 'sent' ? 'to' : 'from',
            key: 'contact',
            render: (text, record) => (
                <div className="flex items-center gap-2">
                    {!record.read && <GoDotFill className="text-brandBlue-darkest" />}
                    <span className={!record.read ? 'text-brandGray-brandBlack' : 'text-brandGray-darkest'}>{text}</span>
                </div>
            ),
        },
        {
            title: 'Message',
            dataIndex: 'message',
            key: 'message',
            render: (text) => <span className="text-brandGray-darkest line-clamp-1">{text}</span>
        },
        {
            title: 'Date & Time',
            dataIndex: 'date',
            key: 'date',
            render: (text) => <span className="text-brandGray-darkest">{text}</span>,
            sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <div className="flex gap-3">
                    <button
                        onClick={() => handleStarToggle(record.key)}
                        className="text-lg text-brandGray-light hover:text-yellow-400">
                        {record.starred ?
                            <GoStarFill className="text-yellow-400" /> :
                            <GoStar className="text-brandGray-light" />
                        }
                    </button>
                    <button
                        onClick={() => handleDelete(record.key)}
                        className="text-lg text-brandGray-light hover:text-brandRed">
                        <AiOutlineDelete />
                    </button>
                    <button
                        onClick={() => handleToggleReadStatus(record.key)}
                        className="text-lg text-brandGray-light hover:text-brandBlue">
                        {record.read ?
                            <GoRead /> :
                            <MdOutlineMarkEmailUnread className="text-brandBlue" />
                        }
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div className="flex items-center gap-4">
                    <Dropdown
                        menu={{
                            items,
                            selectable: true,
                            defaultSelectedKeys: ['inbox'],
                            onClick: handleMenuClick
                        }}
                        trigger={["click"]}
                    >
                        <span className="!text-brandBlue-darkest !text-lg !border-none cursor-pointer flex items-center">
                            {selectedMenu.charAt(0).toUpperCase() + selectedMenu.slice(1)}
                            <DownOutlined className="ml-2" />
                        </span>
                    </Dropdown>
                </div>

                <div className="flex gap-3">
                    <div className="w-full md:w-64">
                        <Input
                            placeholder="Search messages..."
                            prefix={<SearchOutlined className="text-gray-400" />}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div>
                        <MoreDropdownMenu/>
                    </div>
                </div>
            </div>

            <Table
                columns={columns}
                dataSource={filteredData.filter(item => {
                    if (selectedMenu === 'starred') return item.starred;
                    if (selectedMenu === 'sent') return item.to === 'me';
                    return true; // inbox
                })}
                scroll={{ x: true }}
                rowClassName={(record) => !record.read ? 'bg-blue-50' : ''}
            />
        </div>
    );
};

export default MessagesPage;