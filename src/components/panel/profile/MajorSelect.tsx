// src/components/MajorSelect.tsx
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { useGetMajors } from "@/hooks/university/useGetMajors";
import { useDebounce } from "@/hooks/useDebounce";
import type { SelectProps } from "antd";
import type { Major } from "@/types/types";

const { Option } = Select;

interface MajorSelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const MajorSelect: React.FC<MajorSelectProps> = ({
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
    } = useGetMajors(pageSize, searchTerm);

    const options = (data?.pages.flat() ?? []) as Major[];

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
            showSearch
            placeholder="Major"
            filterOption={false}
            onSearch={setSearchInput}
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
        >
            {options.map((maj) => (
                <Option
                    key={maj.universityMajorId}
                    value={String(maj.universityMajorId)}
                >
                    {maj.name}
                </Option>
            ))}
        </Select>
    );
};
