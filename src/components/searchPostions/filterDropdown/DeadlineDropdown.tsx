/* eslint-disable */
"use client"
import React, {useEffect, useState} from 'react';
import {Badge, Button, Checkbox, Divider, Drawer, Popover} from 'antd';
import {IoMdArrowDropdown} from "react-icons/io";

const DeadlineDropdownDrawer: React.FC = () => {
    const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
    const [searchTerm, setSearchTerm] = useState("");
    const [open, setOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    
    const selectedCount = Object.values(checkedItems).filter(Boolean).length;

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleCheckboxChange = (key: string) => {
        setCheckedItems(prev => ({...prev, [key]: !prev[key]}));
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value.toLowerCase());
    };

    const menuItems = [
        {key: '1', label: 'Bachelor’s'},
        {key: '2', label: 'Master’s'},
        {key: '3', label: 'Doctorate'},
        {key: '4', label: 'Postdoc'},
    ];

    const filteredItems = menuItems.filter(item => item.label.toLowerCase().includes(searchTerm));

    const content = (
        <div className="pt-2 min-w-40">
            {/*<Input placeholder="Search..." value={searchTerm} onChange={handleSearchChange} className="mb-2 p-2 border rounded-md w-full" />*/}
            <div className="mt-1 space-y-2">
                {filteredItems.map(item => (
                    <label key={item.key} className="flex items-center  space-x-2">
                        <Checkbox checked={checkedItems[item.key]} onChange={() => handleCheckboxChange(item.key)}/>
                        <span>{item.label}</span>
                    </label>
                ))}
            </div>
            <Divider className="!my-3"/>
            <div className="flex gap-2">
                <Button color="primary" variant="outlined" className="">Remove All</Button>
                <Button type="primary" className="">Done</Button>
            </div>
        </div>
    );

    return (
        <>
            {isMobile ? (
                <>
                    <Button onClick={() => setOpen(true)}
                            className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
                        Program
                        <Badge
                            className=""
                            count={selectedCount}
                            style={{backgroundColor: '#56A6C9'}}/>
                        <IoMdArrowDropdown/>
                    </Button>
                    <Drawer
                        placement="bottom"
                        closable={true}
                        onClose={() => setOpen(false)}
                        open={open}
                        height="50%"
                        className="p-4 !rounded-t-3xl"
                    >
                        {content}
                    </Drawer>
                </>
            ) : (
                <Popover content={content} trigger={["click"]} placement="bottomLeft">
                    <Button
                        className="flex items-center !rounded-xl !shadow hover:!shadow-none !text-brandDarkGray !border-none">
                        Program
                        <Badge
                            count={selectedCount}
                            style={{backgroundColor: '#56A6C9'}}/>
                        <IoMdArrowDropdown/>
                    </Button>
                </Popover>
            )}
        </>
    );
};

export default DeadlineDropdownDrawer;
