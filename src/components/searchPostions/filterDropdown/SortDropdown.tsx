/* eslint-disable */
"use client";

import React, { useEffect, useState } from "react";
import { Dropdown, MenuProps } from "antd";
import { DownOutlined } from "@ant-design/icons";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";

/** API expects: 1 = Date posted, 2 = Deadline, 3 = Start date */
const LABELS: Record<"1" | "2" | "3", string> = {
    "1": "Date posted",
    "2": "Deadline",
    "3": "Start date",
};

export default function SortDropdown() {
    /* keep Sort query param in sync with local state */
    const [sortQ, setSortQ] = useQueryState<"1" | "2" | "3">("Sort");
    const [selectedKey, setSelectedKey] = useState<"1" | "2" | "3">(sortQ ?? "1");

    /* reflect external URL changes (e.g., back/forward) */
    useEffect(() => {
        if (sortQ && sortQ !== selectedKey) setSelectedKey(sortQ);
    }, [sortQ]);

    /* menu click handler */
    const handleMenuClick: MenuProps["onClick"] = (e) => {
        const key = e.key as "1" | "2" | "3";
        setSelectedKey(key);
        setSortQ(key);          // update ?Sort= in URL
    };

    const items: MenuProps["items"] = [
        { key: "1", label: LABELS["1"] },
        { key: "2", label: LABELS["2"] },
        { key: "3", label: LABELS["3"] },
    ];

    return (
        <Dropdown
            menu={{
                items,
                selectable: true,
                selectedKeys: [selectedKey],
                onClick: handleMenuClick,
            }}
            trigger={["click"]}
        >
      <span className="!text-brandBlue !text-sm cursor-pointer">
        Sort By {LABELS[selectedKey]} <DownOutlined className="ml-1" />
      </span>
        </Dropdown>
    );
}
