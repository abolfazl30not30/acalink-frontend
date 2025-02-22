import React from 'react';
import PositionBox from "@/components/searchPostions/PostitionBox";
import PositionDetails from "@/components/searchPostions/PositionDetails";
import { Pagination } from 'antd';
const Positions: React.FC = () => {

    return (
        <section className="pt-6 pb-12 w-full bg-mainBackground flex justify-center">
            <div className="mt-5 w-3/4 flex gap-5">
                <div className="w-1/3 flex flex-col gap-3">
                    <div className="px-4 py-3 bg-white border-2 border-brandBlue rounded flex">
                        <span className="text-brandBlue text-sm">
                            120 Positions
                        </span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <PositionBox/>
                        <PositionBox/>
                        <PositionBox/>
                    </div>
                    <div>
                        <Pagination defaultCurrent={1} total={100}   showSizeChanger={false} align="center" />;
                        <div className="pl-6 text-brandGray font-light">
                            <p>
                                Positions labeled as 'funded' may offer full
                                or partial funding, but this does not guarantee
                                funding. Funding details should be confirmed
                                with the professor.
                            </p>
                        </div>
                    </div>

                </div>
                <div className="w-2/3 bg-white">
                    <PositionDetails/>
                </div>
            </div>
        </section>
    );
};

export default Positions;
