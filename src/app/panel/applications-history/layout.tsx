import React from "react";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="bg-brandBlue-darkest text-white flex justify-center items-center py-5">
        <h2 className="text-2xl font-[500]">Applications history</h2>
      </div>
      {children}
    </div>
  );
}
