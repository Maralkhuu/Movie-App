import React from "react";

export const DateInput = () => {
  return (
    <div className="max-w-7xl">
      <div className="flex justify-between">
        <div className="flex gap-3">
          <div className="rounded-full size-8 flex items-center justify-center bg-[#E5E5E51A]">
            01
          </div>
          <p className="text-[#FAFAFA] font-semibold text-[20px]">
            Pick your moment
          </p>
        </div>
        <p className="text-[#A1A1A1] text-lg">Asia/Ulaanbaatar</p>
      </div>
      <div></div>
    </div>
  );
};
