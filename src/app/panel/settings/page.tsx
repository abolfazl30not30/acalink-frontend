import React from "react";
import SettingsPage from "@/components/panel/settings/settingsPage";


export default function profile() {
  return (
    <div className="p-5 md:p-0 w-full flex justify-center  bg-mainBackground ">
      <div className="my-10 w-full md:w-1/2 bg-white py-5 md:py-10 px-9 md:px-16">
          <SettingsPage/>
      </div>
    </div>
  );
}
