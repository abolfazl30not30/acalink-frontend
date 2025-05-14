// src/components/UniversitySelect.tsx

import React from 'react';
import { Select, Spin } from 'antd';
import {useGetAllUniversities} from "@/hooks";
import type { SelectProps } from 'antd';
import {University} from "@/types/types";

const { Option } = Select;

export interface UniversitySelectProps extends SelectProps<string> {
    pageSize?: number;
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

    const options  = (data?.pages.flat() ?? []) as University[];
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
            placeholder="University"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
            {...props}
        >
            {options.map((uni) => (
                <Option key={uni.universityId} value={uni.universityId}>
                    {uni.name}
                </Option>
            ))}
        </Select>
    );
};
