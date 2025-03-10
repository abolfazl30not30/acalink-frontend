import React from "react";
import ProfileForm from "@/components/panel/profile/ProfileForm";


export default function profile() {
  return (
    <div className="p-5 md:p-0 w-full flex justify-center  bg-mainBackground ">
      <div className="my-10 w-full md:w-1/2 bg-white py-5 md:py-10 px-9 md:px-16">
          <ProfileForm/>
      </div>
    </div>
  );
}
