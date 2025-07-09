// import React from 'react';
// import PositionBox from "@/components/searchPostions/PostitionBox";
// import PositionDetails from "@/components/searchPostions/PositionDetails";
// import { Pagination } from 'antd';
// import SortDropdown from "@/components/searchPostions/filterDropdown/SortDropdown";
//
// const Positions: React.FC = () => {
//     return (
//         <section className="pt-6 pb-12 w-full bg-mainBackground flex  justify-center">
//             <div className="p-5 md:p-0 mt-5 flex flex-col md:flex-row w-full md:w-3/4  gap-5">
//                 <div className="w-full md:w-1/3 flex flex-col gap-3">
//                     <div className="flex justify-between px-4 py-3 bg-white border-2 border-brandBlue rounded flex">
//                         <div>
//                             <span className="text-brandBlue text-sm">120 Positions</span>
//                         </div>
//                         <div>
//                             <SortDropdown/>
//                         </div>
//                     </div>
//                     <div className="flex flex-col gap-4">
//                         <PositionBox/>
//                         <PositionBox/>
//                         <PositionBox/>
//                         <PositionBox/>
//                     </div>
//                     <div>
//                         <Pagination defaultCurrent={1} total={100}   showSizeChanger={false} align="center" />;
//                         <div className="pl-6 text-brandGray font-light">
//                             <p>
//                                 Positions labeled as &apos;funded&apos; may offer full
//                                 or partial funding, but this does not guarantee
//                                 funding. Funding details should be confirmed
//                                 with the professor.
//                             </p>
//                         </div>
//                     </div>
//
//                 </div>
//                 <div className="w-full md:w-2/3 bg-white">
//                     <PositionDetails/>
//                 </div>
//             </div>
//         </section>
//     );
// };
//
// export default Positions;
