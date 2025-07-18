import React from "react";
import ApplicationsTable from "@/components/panel/applicationHistory/ApplicationsTable";



export default function applicationHistory() {
  return (
      <>
          <div className="bg-brandBlue-darkest text-white flex justify-center items-center py-5">
              <h2 className="text-2xl font-[500]">Applications history</h2>
          </div>
          <div className="p-5 md:p-0 w-full flex justify-center  bg-mainBackground ">
              <div className="my-10 w-full md:w-2/3 bg-white py-5 md:py-10 px-9 md:px-16">
                  <ApplicationsTable/>
              </div>
          </div>
      </>
  );
}
