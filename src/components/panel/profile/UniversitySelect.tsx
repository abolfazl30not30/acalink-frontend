// src/components/UniversitySelect.tsx

import React from 'react';
import { Select, Spin } from 'antd';
import {useGetAllUniversities} from "@/hooks";
import {University} from "@/types/types";

const { Option } = Select;

interface UniversitySelectProps {
    pageSize?: number;
    value?: string;
    onChange?: (value: string) => void;
}

export const UniversitySelect: React.FC<UniversitySelectProps> = ({
                                                                      pageSize = 15,
                                                                      ...props}) => {
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllUniversities(pageSize);

    const options : University[] = data?.pages.flat() ?? [];
    const onPopupScroll: React.UIEventHandler<HTMLDivElement> = e => {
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
            placeholder="Select a university"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            filterOption={(input, opt) =>
                opt?.children.toString().toLowerCase().includes(input.toLowerCase())
            }
            onPopupScroll={onPopupScroll}
            {...props}
        >
            {options.map(uni => (
                <Option key={uni.universityId} value={uni.universityId}>
                    {uni.name}
                </Option>
            ))}
        </Select>
    );
};
