import React from "react";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex justify-center items-center w-full h-screen bg-gradient-to-t from-[#032C3E] to-[#0875A4]">
      {children}
    </div>
  );
}
