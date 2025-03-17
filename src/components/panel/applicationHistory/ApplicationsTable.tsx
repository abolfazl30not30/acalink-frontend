"use client"
import { Button, Input, Pagination, Table } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { GoDotFill } from "react-icons/go";
import Link from 'next/link'

interface ApplicationDataType {
    key: string;
    positionTitle: string;
    country: string;
    institution: string;
    applyStatus: string;
    dateApplied: string;
}

const ApplicationsTable = () => {

    const data: ApplicationDataType[] = [
        {
            key: '1',
            positionTitle: 'PhD position',
            country: 'United States',
            institution: 'Texas A&M University',
            applyStatus: 'Application viewed',
            dateApplied: 'Sep 12, 2025',
        },
        {
            key: '2',
            positionTitle: 'Research Fellow',
            country: 'Canada',
            institution: 'University of Toronto',
            applyStatus: 'Applied',
            dateApplied: 'Oct 5, 2025',
        },
        {
            key: '3',
            positionTitle: 'Postdoc Position',
            country: 'Germany',
            institution: 'Max Planck Institute',
            applyStatus: 'Not selected',
            dateApplied: 'Nov 20, 2025',
        },
    ];

    const columns: ColumnsType<ApplicationDataType> = [
        {
            title: 'Position title',
            dataIndex: 'positionTitle',
            key: 'positionTitle',
            render: (text) => <Link href={"/panel/applications-history"} className="text-brandBlue">{text}</Link>,
        },
        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
            className: 'text-brandGray-darkest',
        },
        {
            title: 'Institution',
            dataIndex: 'institution',
            key: 'institution',
            className: 'text-brandGray-darkest'
        },
        {
            title: 'Apply status',
            dataIndex: 'applyStatus',
            key: 'applyStatus',
            render: (status) => (
                <span className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                    status === 'Application viewed' ? 'text-brandGreen' :
                        status === 'Applied' ? 'text-brandOrange-light' :
                            'text-brandRed'
                }`}><GoDotFill />{status}</span>
            ),
        },
        {
            title: 'Date applied',
            dataIndex: 'dateApplied',
            key: 'dateApplied',
            className: 'text-brandGray-darkest',
            sorter: (a, b) => new Date(a.dateApplied).getTime() - new Date(b.dateApplied).getTime(),
        },
    ];

    return (
        <div className="">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-xl font-semibold text-brandBlack">List of applications</h1>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <Input
                        placeholder="Search applications..."
                        prefix={<SearchOutlined className="text-gray-400" />}
                        className="w-full md:w-64"
                    />
                    <Button
                        type="primary"
                    >
                        Recommended positions
                    </Button>
                </div>
            </div>

            {/* Table */}
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: true }}
                className="mb-6"
            />

        </div>
    );
};

export default ApplicationsTable;