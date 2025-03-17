"use client"
import { Button, Input, Pagination, Table } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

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
            applyStatus: 'In Review',
            dateApplied: 'Nov 20, 2025',
        },
    ];

    const columns: ColumnsType<ApplicationDataType> = [
        {
            title: 'Position title',
            dataIndex: 'positionTitle',
            key: 'positionTitle',
        },
        {
            title: 'Country',
            dataIndex: 'country',
            key: 'country',
        },
        {
            title: 'Institution',
            dataIndex: 'institution',
            key: 'institution',
        },
        {
            title: 'Apply status',
            dataIndex: 'applyStatus',
            key: 'applyStatus',
            render: (status) => (
                <span className={`px-2 py-1 rounded-full text-xs ${
                    status === 'Application viewed' ? 'bg-blue-100 text-blue-800' :
                        status === 'Applied' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                }`}>
          {status}
        </span>
            ),
        },
        {
            title: 'Date applied',
            dataIndex: 'dateApplied',
            key: 'dateApplied',
            sorter: (a, b) => new Date(a.dateApplied).getTime() - new Date(b.dateApplied).getTime(),
        },
    ];

    return (
        <div className="p-6 bg-white rounded-lg shadow-sm">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-2xl font-semibold text-gray-800">List of applications</h1>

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
                pagination={true}
                scroll={{ x: true }}
                className="mb-6"
            />

            {/* Pagination */}
            <div className="flex justify-center">
                <Pagination
                    defaultCurrent={1}
                    total={100}
                    showSizeChanger={false}
                    showQuickJumper
                    className="antd-pagination"
                />
            </div>
        </div>
    );
};

export default ApplicationsTable;