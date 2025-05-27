/* -----------------------------------------------------------
   MajorSelect – shows the full label even when value is pre-filled
   ----------------------------------------------------------- */
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import type { SelectProps } from "antd";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetMajors } from "@/hooks/university/useGetMajors";
import { useGetMajorById } from "@/hooks/university/useGetMajorById";
import type { Major } from "@/types/types";

const { Option } = Select;

interface MajorSelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const MajorSelect: React.FC<MajorSelectProps> = ({
                                                            pageSize = 10,
                                                            value,
                                                            onChange,
                                                            ...rest
                                                        }) => {

    const [input, setInput] = useState("");
    const search = useDebounce(input, 400);


    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetMajors(pageSize, search);

    const list = (data?.pages.flat() ?? []) as Major[];

    const needSingle =
        !!value && !list.some((m) => String(m.universityMajorId) === value);

    const deptId = value ?? undefined;
    const { data: one } = useGetMajorById(deptId, needSingle);

    const options: Major[] = one ? [one, ...list] : list;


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
            value={value}
            onChange={onChange}
            showSearch
            placeholder="Major"
            filterOption={false}
            onSearch={setInput}
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            optionFilterProp="children"
            onPopupScroll={onPopupScroll}
            {...rest}
        >
            {options.map((m) => (
                <Option key={m.universityMajorId} value={String(m.universityMajorId)}>
                    {m.name}
                </Option>
            ))}
        </Select>
    );
};
