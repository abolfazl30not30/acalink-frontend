/* eslint-disable */
"use client";

import React, { useEffect, useState } from "react";
import { Button, Input } from "antd";
import { MdSearch } from "react-icons/md";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";

const SearchInput: React.FC = () => {

    const [queryText, setQueryText] = useQueryState<string>("Text");


    const [value, setValue] = useState(queryText ?? "");


    useEffect(() => {
        if (queryText !== value) setValue(queryText ?? "");

    }, [queryText]);


    const handleSearch = () => {
        value ? setQueryText(value) : setQueryText(null);
    };

    const handleKeyPress: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
        if (e.key === "Enter") handleSearch();
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 md:gap-0 w-full">
            <Input
                size="large"
                prefix={<MdSearch className="text-brandGray-placeholder text-[1.4rem]" />}
                placeholder="Field of study, skill, or keyword"
                className="!h-[50px] sm:!rounded-r-none !border-none"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyPress={handleKeyPress}
                allowClear
            />

            <Button
                size="large"
                type="primary"
                className="sm:!rounded-l-none sm:!h-[50px]"
                onClick={handleSearch}
            >
                Search
            </Button>
        </div>
    );
};

export default SearchInput;
