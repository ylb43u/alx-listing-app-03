// components/Pill.tsx
import { PillProps } from "@/interfaces";
import React from "react";



const Pill: React.FC<PillProps> = ({ label, onClick, active }) => {
  return (
    <button
      onClick={onClick}
      className="text-[#2B7A66] border border-[#2B7A66] rounded-full px-4 py-1 text-sm font-normal"
    >
       {label}
    </button>
  );
};

export default Pill;
