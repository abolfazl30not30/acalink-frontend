/* eslint-disable */
"use client";

import React, { useState } from "react";
import { Dropdown, MenuProps, Button } from "antd";
import { DownOutlined } from "@ant-design/icons";

type SortType = "asc" | "desc" | "alpha";

const SortDropdown: React.FC = () => {
    const [selectedSort, setSelectedSort] = useState<string>("Relevance");

    const handleMenuClick: MenuProps["onClick"] = (e) => {
        const sortType = e.key as SortType;
        setSelectedSort(e.domEvent.currentTarget.textContent || "Relevance");
    };

    const items: MenuProps["items"] = [
        { key: "1", label: "Relevance" },
        { key: "2", label: "Date posted" },
        { key: "3", label: "Deadline" },
        { key: "4", label: "Start date" },
    ];

    return (
        <Dropdown menu={{ items,selectable: true, defaultSelectedKeys: ['1'], onClick: handleMenuClick }} trigger={["click"]}>
            <span className="!text-brandBlue !text-sm !border-none cursor-pointer">
                Sort By {selectedSort} <DownOutlined className="ml-2" />
            </span>
        </Dropdown>
    );
};

export default SortDropdown;
