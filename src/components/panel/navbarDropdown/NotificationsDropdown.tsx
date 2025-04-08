import { Badge, Dropdown, MenuProps } from 'antd';
import { FaBell } from "react-icons/fa";
import React from "react";
import { IoMdPerson } from "react-icons/io";
import { MdLocalFireDepartment } from "react-icons/md";
import { FaCheck } from "react-icons/fa6";
import { BsFillPersonCheckFill } from "react-icons/bs";
import { IoEye } from "react-icons/io5";
const NotificationsDropdown = () => {
    const items: MenuProps['items'] = [
        {
            key: 'header',
            label: (
                <div className="flex justify-between items-center px-4 py-2 border-b">
                    <h3 className="text-brandBlue-darkest font-semibold">Notifications</h3>
                    <button className="text-brandBlue">
                        Delete all
                    </button>
                </div>
            ),
            disabled: true,
        },
        {
            key: '1',
            label: (
                <div className="py-2 px-2 flex gap-3 justify-between">
                    <div className='flex gap-3'>
                        <div className="flex items-center text-">
                           <span className="p-2 bg-brandGray-lightest text-brandGray-darkest rounded-full">
                               <IoMdPerson />
                           </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-brandDarkGray-light">Please complete your profile. </span>
                            <a href="#" className='text-brandBlue'>Complete profile</a>
                        </div>
                    </div>
                    <div>
                        <span className="text-brandGray text-xs">Today 5:49 PM</span>
                    </div>
                </div>
            ),
        },
        {
            key: '2',
            label: (
                <div className="py-2 px-2 gap-3 flex justify-between">
                    <div className='flex gap-3'>
                        <div className="flex items-center text-">
                           <span className="p-2 bg-brandGray-lightest text-brandOrange rounded-full">
                               <MdLocalFireDepartment />
                           </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-brandDarkGray-light">{'Great news! A professor thinks you\'re a great fit.'}</span>
                            <a href="#" className='text-brandBlue'>Apply now</a>
                        </div>
                    </div>
                    <div>
                        <span className="text-brandGray text-xs">1 day ago</span>
                    </div>
                </div>
            ),
        },
        {
            key: '3',
            label: (
                <div className="py-2 px-2 gap-3 flex justify-between">
                    <div className='flex gap-3'>
                        <div className="flex items-center text-">
                           <span className="p-2 bg-brandGray-lightest text-brandGreen rounded-full">
                               <FaCheck />
                           </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-brandDarkGray-light">Your application has been submitted to the professor.  </span>
                            <a href="#" className='text-brandBlue'>Complete profile</a>
                        </div>
                    </div>
                    <div>
                        <span className="text-brandGray text-xs">1 day ago</span>
                    </div>
                </div>
            ),
        },
        {
            key: '4',
            label: (
                <div className="py-2 px-2 gap-3 flex justify-between">
                    <div className='flex gap-3'>
                        <div className="flex items-center text-">
                           <span className="p-2 bg-brandGray-lightest text-brandOrange rounded-full">
                               <BsFillPersonCheckFill />
                           </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-brandDarkGray-light">We’ve found a position that matches your profile. </span>
                            <a href="#" className='text-brandBlue'>See recommended position</a>
                        </div>
                    </div>
                    <div>
                        <span className="text-brandGray text-xs">1 day ago</span>
                    </div>
                </div>
            ),
        },
        {
            key: '5',
            label: (
                <div className="py-2 px-2 gap-3 flex justify-between">
                    <div className='flex gap-3'>
                        <div className="flex items-center text-">
                           <span className="p-2 bg-brandGray-lightest text-brandGray-darkest rounded-full">
                               <IoEye />
                           </span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-brandDarkGray-light">Your application has been viewed by the professor. </span>
                            <a href="#" className='text-brandBlue'>Track your application</a>
                        </div>
                    </div>
                    <div>
                        <span className="text-brandGray text-xs">1 day ago</span>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <Dropdown
            menu={{ items }}
            trigger={['click']}
            overlayClassName="!w-100 shadow-lg"
            placement="bottomRight" arrow
        >
            <button onClick={(e) => e.preventDefault()} className="px-2 !h-full  hover:bg-[#F4F8FB]">
                <Badge dot color="#56A6C9" offset={[-4, 10]}  className="cursor-pointer">
                    <FaBell className="mt-[0.37rem] text-xl text-brandGray hover:text-brandBlue"/>
                </Badge>
            </button>
        </Dropdown>
    );
};

export default NotificationsDropdown;