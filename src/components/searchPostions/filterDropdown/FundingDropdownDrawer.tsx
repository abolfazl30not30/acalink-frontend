
"use client";

import React, { useEffect, useState } from "react";
import { Badge, Button, Checkbox, Divider, Drawer, Popover } from "antd";
import { IoMdArrowDropdown } from "react-icons/io";
import { useQueryState } from "@/hooks/useQueryState/useQueryState";

type FundingKey = "has" | "none";
const OPTIONS: { key: FundingKey; label: string }[] = [
    { key: "has",  label: "Has funding" },
    { key: "none", label: "No funding" },
];

interface FundingDropdownProps {
    onChange?: (v: FundingKey | null) => void;
}

const FundingDropdownDrawer: React.FC<FundingDropdownProps> = ({ onChange }) => {

    const [funding, setFunding] = useQueryState<"true" | "false">("HasFund");


    const [selected, setSelected] = useState<FundingKey | null>(null);

    useEffect(() => {
        if (funding === "true")  setSelected("has");
        else if (funding === "false") setSelected("none");
        else setSelected(null);
    }, [funding]);

    const badgeCount = selected ? 1 : 0;


    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth <= 768);
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);


    const toggle = (key: FundingKey) => {
        const next = selected === key ? null : key;
        setSelected(next);
        onChange?.(next);


        next === "has"
            ? setFunding("true")
            : next === "none"
                ? setFunding("false")
                : setFunding(null);
    };

    const clear = () => {
        setSelected(null);
        onChange?.(null);
        setFunding(null);
    };

    const close = () => setOpen(false);


    const menu = (
        <div className="pt-2 min-w-52">
            {OPTIONS.map((o) => (
                <label key={o.key} className="flex items-center space-x-2 py-1">
                    <Checkbox checked={selected === o.key} onChange={() => toggle(o.key)} />
                    <span>{o.label}</span>
                </label>
            ))}

            <Divider className="!my-3" />
            <div className="flex gap-2">
                <Button onClick={clear}>Remove</Button>
                <Button onClick={close} type="primary" >
                    Done
                </Button>
            </div>
        </div>
    );


    const Trigger = (
        <Button className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
            Funding
            <Badge count={badgeCount} style={{ backgroundColor: "#56A6C9" }} />
            <IoMdArrowDropdown />
        </Button>
    );

    return isMobile ? (
        <>
            <span onClick={() => setOpen(true)}>{Trigger}</span>
            <Drawer
                placement="bottom"
                open={open}
                height="35%"
                onClose={close}
                closable
                className="p-4 !rounded-t-3xl"
            >
                {menu}
            </Drawer>
        </>
    ) : (
        <Popover content={menu} trigger={["click"]} placement="bottomLeft">
            {Trigger}
        </Popover>
    );
};

export default FundingDropdownDrawer;
