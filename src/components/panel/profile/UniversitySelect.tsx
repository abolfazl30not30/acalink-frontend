
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import type { SelectProps } from "antd";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllUniversities } from "@/hooks";
import { useGetUniversityById } from "@/hooks/university/useGetUniversityById";
import type { University } from "@/types/types";

const { Option } = Select;

export interface UniversitySelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const UniversitySelect: React.FC<UniversitySelectProps> = ({
                                                                      pageSize = 15,
                                                                      value,
                                                                      onChange,
                                                                      ...rest
                                                                  }) => {
    /* ─── paged list with search ─── */
    const [input, setInput] = useState("");
    const search = useDebounce(input, 300);

    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllUniversities(pageSize, search);

    const list = (data?.pages.flat() ?? []) as University[];

    const id = value ?? undefined;

    const { data: oneRec } = useGetUniversityById(
        id,
        !!id && !list.some((u) => String(u.universityId) === id)
    );

    const options: University[] = oneRec ? [oneRec, ...list] : list;

    /* ─── infinite scroll sentinel ─── */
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
            placeholder="University"
            filterOption={false}
            onSearch={setInput}
            optionFilterProp="children"
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            onPopupScroll={onPopupScroll}
            {...rest}
        >
            {options.map((u) => (
                <Option key={u.universityId} value={String(u.universityId)}>
                    {u.name}
                </Option>
            ))}
        </Select>
    );
};
