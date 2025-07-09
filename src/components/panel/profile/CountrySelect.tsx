/* -----------------------------------------------------------
   CountrySelect – supports infinite search + single-id preload
   ----------------------------------------------------------- */
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllCountries } from "@/hooks/country/useGetAllCountries";
import { useGetCountryById } from "@/hooks/country/useGetCountryById";
import type { SelectProps } from "antd";
import type { Country } from "@/types/types";

const { Option } = Select;

export interface CountrySelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const CountrySelect: React.FC<CountrySelectProps> = ({
                                                                pageSize = 20,
                                                                value,
                                                                onChange,
                                                                ...rest
                                                            }) => {
    /* search box text */
    const [input, setInput] = useState("");
    const search = useDebounce(input, 300);

    /* paged list */
    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllCountries(pageSize, search);

    const list = (data?.pages.flat() ?? []) as Country[];

    /* fetch single record if current value isn’t in the list */
    const needSingle =
        !!value && !list.some((c) => String(c.countryId) === value);

    const deptId = value ?? undefined;
    const { data: single } = useGetCountryById(deptId, needSingle);

    const options: Country[] = single ? [single, ...list] : list;

    /* infinite scroll handler */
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
            showSearch
            placeholder="Country"
            filterOption={false}
            onSearch={setInput}
            notFoundContent={isLoading ? <Spin size="small" /> : null}
            loading={isFetchingNextPage}
            onPopupScroll={onPopupScroll}
            {...rest}
        >
            {options.map((c) => (
                <Option key={c.countryId} value={String(c.countryId)}>
                    {c.name}
                </Option>
            ))}
        </Select>
    );
};
