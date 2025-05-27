
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetDepartmentsByUniversity } from "@/hooks/university/useGetDepartmentsByUniversity";
import { useGetDepartmentById } from "@/hooks/university/useGetDepartmentById";
import type { SelectProps } from "antd";
import type { Department } from "@/types/types";

const { Option } = Select;

interface DepartmentSelectProps extends SelectProps<string> {
    universityId?: string | null;
    pageSize?: number;
}

export const DepartmentSelect: React.FC<DepartmentSelectProps> = ({
                                                                      universityId,
                                                                      pageSize = 10,
                                                                      value,
                                                                      onChange,
                                                                      ...rest
                                                                  }) => {
    /* search text */
    const [input, setInput] = useState("");
    const search = useDebounce(input, 400);

    /* paged list (optionally filtered by university) */
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetDepartmentsByUniversity(universityId ?? undefined, pageSize, search);

    const list = (data?.pages.flat() ?? []) as Department[];

    /* fetch single record if current value isn’t in list */
    const needSingle =
        !!value && !list.some((d) => String(d.universityDepartmentId) === value);
    const deptId = value ?? undefined;
    const { data: one } = useGetDepartmentById(deptId, needSingle);

    const options: Department[] = one ? [one, ...list] : list;

    /* infinite scrolling sentinel */
    const onPopupScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
        const t = e.currentTarget;
        if (
            t.scrollTop + t.clientHeight >= t.scrollHeight - 50 &&
            hasNextPage &&
            !isFetchingNextPage
        )
            fetchNextPage();
    };

    return (
        <Select<string>
            value={value}
            onChange={onChange}
            disabled={!universityId}
            showSearch
            placeholder="Department"
            filterOption={false}
            onSearch={setInput}
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
            {...rest}
        >
            {options.map((d) => (
                <Option
                    key={d.universityDepartmentId}
                    value={String(d.universityDepartmentId)}
                >
                    {d.name}
                </Option>
            ))}
        </Select>
    );
};
