
import React from 'react';
import { Select, Spin } from 'antd';
import { useGetDepartmentsByUniversity } from '@/hooks/university/useGetDepartmentsByUniversity';
import type { SelectProps } from 'antd';
import {Department} from "@/types/types";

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
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetDepartmentsByUniversity(universityId, pageSize);

    const options = (data?.pages.flat() ?? []) as Department[];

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
            placeholder="Department"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
            {...props}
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
