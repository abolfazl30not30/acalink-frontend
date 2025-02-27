import React from 'react';
import { MdBookmarkBorder } from "react-icons/md";

const PositionBox: React.FC = () => {

    return (
        <div className="p-5 bg-white flex flex-col rounded gap-4">
            <div className="flex justify-between text-xl">
                <h4 className="">Position title</h4>
                <button className="text-brandGray text-[1.4rem]">
                    <MdBookmarkBorder/>
                </button>
            </div>
            <div className="flex justify-between items-center">
                <h5 className="text-brandGray-darkest">
                    Country
                </h5>
                <span className="text-[#595959] text-sm rounded-full px-3 py-1 bg-brandGray-lightest">Funded</span>
            </div>
            <div className="flex justify-between ">
                <h5 className="text-brandGray-darkest">
                    Institution
                </h5>

            </div>
            <div className="flex justify-between ">
                <h5 className="text-brandGray-darkest">
                    Department
                </h5>

            </div>
            <div className="flex justify-between ">
                <h5 className="text-brandGray-darkest">
                    Start date
                </h5>

            </div>
            <div className="flex justify-between ">
                <h5 className="text-brandGray-darkest">
                    Deadline
                </h5>
            </div>
        </div>
    );
};

export default PositionBox;
