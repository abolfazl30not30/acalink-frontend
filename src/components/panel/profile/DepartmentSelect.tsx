
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { useGetDepartmentsByUniversity } from "@/hooks/university/useGetDepartmentsByUniversity";
import { useDebounce } from "@/hooks/useDebounce";
import type { SelectProps } from "antd";
import type { Department } from "@/types/types";

const { Option } = Select;

interface DepartmentSelectProps extends SelectProps<string> {
    universityId?: string;
    pageSize?: number;
}

export const DepartmentSelect: React.FC<DepartmentSelectProps> = ({
                                                                      universityId,
                                                                      pageSize = 10,
                                                                      ...props
                                                                  }) => {
    const [searchInput, setSearchInput] = useState("");
    const searchTerm = useDebounce(searchInput, 400);

    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetDepartmentsByUniversity(universityId, pageSize, searchTerm);

    const options = (data?.pages.flat() ?? []) as Department[];
    console.log(universityId)
    const onPopupScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
        const t = e.currentTarget;
        if (
            t.scrollTop + t.clientHeight >= t.scrollHeight - 50 &&
            hasNextPage &&
            !isFetchingNextPage
        ) {
            fetchNextPage();
        }
    };

    return (
        <Select<string>
            {...props}
            disabled={!universityId}
            showSearch
            placeholder="Department"
            filterOption={false}
            onSearch={setSearchInput}
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
        >
            {options.map((dept) => (
                <Option
                    key={dept.universityDepartmentId}
                    value={String(dept.universityDepartmentId)}
                >
                    {dept.name}
                </Option>
            ))}
        </Select>
    );
};
