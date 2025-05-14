
import React from 'react';
import { Select, Spin } from 'antd';
import { useGetMajors } from '@/hooks/university/useGetMajors';
import type { SelectProps } from 'antd';
import {Major} from "@/types/types";

const { Option } = Select;

interface MajorSelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const MajorSelect: React.FC<MajorSelectProps> = ({
                                                            pageSize = 10,
                                                            ...props
                                                        }) => {
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetMajors(pageSize);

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
            showSearch
            placeholder="Major"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
            {...props}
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
