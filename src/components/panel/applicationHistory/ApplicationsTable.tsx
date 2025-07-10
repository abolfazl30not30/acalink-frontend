/* -----------------------------------------------------------
   src/components/panel/applications/ApplicationsTable.tsx
   ----------------------------------------------------------- */
"use client";

import { useEffect, useMemo, useState } from "react";
import { Input, Table, Spin } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GoDotFill } from "react-icons/go";
import Link from "next/link";

import { useGetPositionApplies } from "@/hooks/positionApply/positionApply";
import type { PositionApply } from "@/types/types";

/* شکل ردیف جدول پس از تبدیل دادهٔ API */
interface RowData {
    key: number;
    positionTitle: string;
    country: string;
    institution: string;
    applyStatus: string;
    dateApplied: string;
    rawDate: string;         // برای مرتب‌سازی
}

export default function ApplicationsTable() {
    /* ---------- جست‌وجو و صفحه ---------- */
    const [search, setSearch] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const pageSize = 10;

    /* debounce ساده برای search */
    useEffect(() => {
        const id = setTimeout(() => setDebouncedSearch(search.trim()), 400);
        return () => clearTimeout(id);
    }, [search]);

    /* ---------- React-Query ---------- */
    const { data, isLoading, isError } = useGetPositionApplies({
        pageNumber: page,
        pageSize,
        search: debouncedSearch,
    });

    /* ---------- دادهٔ جدول ---------- */
    const tableData: RowData[] = useMemo(
        () =>
            (data ?? []).map((a: PositionApply) => ({
                key: a.positionApplyId,
                positionTitle: a.positionTitle,
                country: a.countryName,
                institution: a.universityName,
                applyStatus: a.statusName,
                dateApplied: new Date(a.creationDateTime).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                }),
                rawDate: a.creationDateTime,
            })),
        [data],
    );

    /* ---------- ستون‌ها ---------- */
    const columns: ColumnsType<RowData> = [
        {
            title: "Position title",
            dataIndex: "positionTitle",
            key: "positionTitle",
            render: (text) => (
                <Link href="/panel/applications-history" className="text-brandBlue">
                    {text}
                </Link>
            ),
        },
        {
            title: "Country",
            dataIndex: "country",
            key: "country",
            className: "text-brandGray-darkest",
        },
        {
            title: "Institution",
            dataIndex: "institution",
            key: "institution",
            className: "text-brandGray-darkest",
        },
        {
            title: "Apply status",
            dataIndex: "applyStatus",
            key: "applyStatus",
            render: (status) => (
                <span
                    className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                        status === "Application viewed"
                            ? "text-brandGreen"
                            : status === "Applied"
                                ? "text-brandOrange-light"
                                : "text-brandRed"
                    }`}
                >
          <GoDotFill />
                    {status}
        </span>
            ),
        },
        {
            title: "Date applied",
            dataIndex: "dateApplied",
            key: "dateApplied",
            className: "text-brandGray-darkest",
            sorter: (a, b) =>
                new Date(a.rawDate).getTime() - new Date(b.rawDate).getTime(),
        },
    ];

    /* ---------- رندر ---------- */
    return (
        <div>
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <h1 className="text-xl font-semibold text-brandBlack">
                    List of applications
                </h1>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <Input
                        placeholder="Search applications..."
                        prefix={<SearchOutlined className="text-gray-400" />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        allowClear
                        className="w-full md:w-64"
                    />
                </div>
            </div>

            {/* Table */}
            {isLoading ? (
                <div className="flex justify-center py-10">
                    <Spin size="large" />
                </div>
            ) : isError ? (
                <p className="text-center text-brandRed">Could not load data.</p>
            ) : (
                <Table
                    columns={columns}
                    dataSource={tableData}
                    rowKey="key"
                    pagination={{
                        current: page,
                        pageSize,
                        onChange: (p) => setPage(p),
                        hideOnSinglePage: (data?.length ?? 0) <= pageSize,
                    }}
                    scroll={{ x: true }}
                />
            )}
        </div>
    );
}
