// src/components/CountrySelect.tsx
"use client";

import React, { useState } from "react";
import { Select, Spin } from "antd";
import { MdLocationOn } from "react-icons/md";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetAllCountries } from "@/hooks/country/useGetAllCountries";
import type { Country } from "@/types/types";
import type { SelectProps } from "antd";

const { Option } = Select;

interface CountrySelectProps extends SelectProps<string> {
    pageSize?: number;
}

export const CountrySelect: React.FC<CountrySelectProps> = ({
                                                                pageSize = 20,
                                                                ...props
                                                            }) => {
    /* search input debounced */
    const [searchInput, setSearchInput] = useState("");
    const searchTerm = useDebounce(searchInput, 400);

    const {
        data,
        isLoading,
        isFetchingNextPage,
        fetchNextPage,
        hasNextPage,
    } = useGetAllCountries(pageSize, searchTerm);

    const options = (data?.pages.flat() ?? [])as Country[];

    /* infinite scroll */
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
        <div className="w-full custom-select-wrapper">
            <Select<string>
                placement="bottomLeft"
                size="large"
                showSearch
                prefix={<MdLocationOn className="text-brandGray-placeholder text-[1.3rem]" />}
                placeholder="Country"
                optionFilterProp="children"
                filterOption={false}
                onSearch={setSearchInput}
                notFoundContent={isLoading ? <Spin size="small" /> : null}
                loading={isFetchingNextPage}
                onPopupScroll={onPopupScroll}
                className="!w-full !h-[50px]"
                {...props}
            >
                {options.map((c) => (
                    <Option key={c.countryId} value={String(c.countryId)}>
                        {c.name}
                    </Option>
                ))}
            </Select>
        </div>
    );
};
