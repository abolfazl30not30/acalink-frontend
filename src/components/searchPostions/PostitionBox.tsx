"use client";

import React from "react";
import { MdBookmarkBorder } from "react-icons/md";
import { Tag } from "antd";
import {Position} from "@/types/types";



const formatDate = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

const PositionBox: React.FC<Position> = ({
                                             title,
                                             countryName,
                                             cityName,
                                             universityName,
                                             universityDepartmentName,
                                             startDateTime,
                                             endDateTime,
                                             hasFund,
                                         }) => {
    return (
        <div className="p-5 bg-white flex flex-col rounded gap-4">
            {/* Title + bookmark */}
            <div className="flex justify-between items-center text-xl">
                <h4>{title}</h4>
                <button className="text-brandGray text-[1.4rem]">
                    <MdBookmarkBorder />
                </button>
            </div>

            {/* Location & funding tag */}
            <div className="flex justify-between items-center">
                <h5 className="text-brandGray-darkest">
                    {countryName}
                    {cityName ? `, ${cityName}` : ""}
                </h5>
                {
                    hasFund && ( <span className="text-[#595959] text-sm rounded-full px-3 py-1 bg-brandGray-lightest">Funded</span>)
                }
            </div>

            {/* Institution */}
            <div className="flex justify-between">
                <h5 className="text-brandGray-darkest">Institution</h5>
                <span className="text-[0.9rem] text-brandBlack-dark">{universityName}</span>

            </div>

            {/* Department */}
            <div className="flex justify-between">
                <h5 className="text-brandGray-darkest">Department</h5>
                <span className="text-[0.9rem] text-brandBlack-dark">{universityDepartmentName}</span>
            </div>

            {/* Start date */}
            <div className="flex justify-between">
                <h5 className="text-brandGray-darkest">Start date</h5>
                <span className="text-[0.9rem] text-brandBlack-dark">{formatDate(startDateTime)}</span>
            </div>

            {/* Deadline */}
            <div className="flex justify-between">
                <h5 className="text-brandGray-darkest">Deadline</h5>
                <span className="text-[0.9rem] text-brandBlack-dark">{formatDate(endDateTime)}</span>
            </div>
        </div>
    );
};

export default PositionBox;
