"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { useGetAllUniversities } from "@/hooks";       // ← your infinite hook
import type { SelectProps } from "antd";
import type { University } from "@/types/types";
import {useDebounce} from "@/hooks/useDebounce";

const { Option } = Select;

export interface UniversitySelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const UniversitySelect: React.FC<UniversitySelectProps> = ({
                                                                      pageSize = 15,
                                                                      ...props
                                                                  }) => {

    const [searchInput, setSearchInput] = useState("");
    const searchTerm = useDebounce(searchInput, 300);

    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllUniversities(pageSize, searchTerm);

    const options = (data?.pages.flat() ?? []) as University[];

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
            showSearch
            placeholder="University"
            {...props}
            filterOption={false}
            onSearch={setSearchInput}
            optionFilterProp="children"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            onPopupScroll={onPopupScroll}
        >
            {options.map((uni) => (
                <Option
                    key={uni.universityId}
                    value={String(uni.universityId)}
                >
                    {uni.name}
                </Option>
            ))}
        </Select>
    );
};