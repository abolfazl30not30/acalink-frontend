"use client"
import React, {useState} from 'react';
import {Dropdown} from "antd";
import {MdFlag, MdOutlineMoreVert} from "react-icons/md";
import type { MenuProps } from 'antd/es/table';
import {AiFillDislike, AiOutlineDelete} from "react-icons/ai";
import {GoRead} from "react-icons/go";
import {IoMdLink} from "react-icons/io";
import ReportModal from "@/components/searchPostions/reportModal/ReportModal";


const MoreDropdownMenuPosition = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const onNotInterested = () =>{

    }
    const onReportPosition = ()=>{
        setIsModalOpen(true)
    }
    const onCopyLink = ()=>{

    }

    const items: MenuProps['items'] = [
        {
            key: 'notInterested',
            label: (
                <div className="flex items-center gap-2">
                    <AiFillDislike  className="text-brandGray"/>
                    <span>Not interested</span>
                </div>
            ),
            onClick: onNotInterested
        },
        {
            key: 'reportPosition',
            label: (
                <div className="flex items-center gap-2 ">
                    <MdFlag  className="text-brandGray"/>
                    <span>Report position</span>
                </div>
            ),
            onClick: onReportPosition,
        },
        {
            key: 'copyLink',
            label: (
                <div className="flex items-center gap-2 ">
                    <IoMdLink className="text-brandGray"/>
                    <span>Copy link</span>
                </div>
            ),
            onClick: onCopyLink,
        },
    ];

    return (
        <>
            <Dropdown menu={{ items }} trigger={['click']}>
                <button className="text-brandGray-darkest text-[2rem] hover:bg-gray-100 rounded-full p-1">
                    <MdOutlineMoreVert />
                </button>
            </Dropdown>
            <ReportModal
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}/>
        </>

    );
};
export default MoreDropdownMenuPosition