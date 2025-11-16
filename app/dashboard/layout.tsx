import LoginHeader from "@/components/Login/LoginHeader";
import React from "react";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex flex-col min-h-screen">
      <LoginHeader />
      <div className="flex flex-col justify-center items-center flex-1">
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;
