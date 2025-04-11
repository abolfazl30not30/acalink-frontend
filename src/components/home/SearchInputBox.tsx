"use client"
import React, {useEffect, useState} from 'react';
import {Button, Input,Select} from "antd";
import { MdSearch } from "react-icons/md"
import { MdLocationOn } from "react-icons/md";
const SearchInputBox: React.FC = () => {

    const onChange = (value: string) => {
        console.log(`selected ${value}`);
    };

    const onSearch = (value: string) => {
        console.log('search:', value);
    };
    const [countries, setCountries] = useState([]);

    useEffect(() => {
        fetch('/data/countries.json')
            .then((res) => res.json())
            .then((data) => setCountries(data))
            .catch((error) => console.error('Error fetching countries:', error));
    }, []);

    return (
        <div className="flex flex-col sm:flex-row gap-4 md:gap-0 w-full">
            <Input
                size="large"
                prefix={<MdSearch className="text-brandGray-placeholder text-[1.4rem]"/>}
                placeholder={"Field of study, skill, or keyword"}
                className="!h-[50px]  sm:!rounded-r-none !border-none "
            />
            <div className="w-full custom-select-wrapper">
                <Select
                    placement="bottomLeft"
                    size="large"
                    showSearch
                    prefix={<MdLocationOn className="text-brandGray-placeholder text-[1.3rem]"/>}
                    placeholder="Country"
                    optionFilterProp="label"
                    onChange={onChange}
                    onSearch={onSearch}
                    options={countries}
                    className="!w-full !h-[50px] "
                />
            </div>
            <Button
                size="large"
                type="primary"
                className="sm:!rounded-l-none sm:!h-[50px] "
            >
                Search
            </Button>
        </div>
    );
};

export default SearchInputBox;
