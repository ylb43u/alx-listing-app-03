// components/FilterGroup.tsx
import React, { useState } from "react";
import Pill from "./Pill";

const filterOptions = ["All", "Top Villa", "Free Reschedule"];

const FilterGroup: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
 <section className="mt-5 bg-white flex justify-center items-center">
    <div className="flex justify-between items-start w-full max-w-[1200px] p-4">
    
     <div className="text-left flex gap-2 items-start">
      
        {filterOptions.map((label) => (
        <Pill
          key={label}
          label={label}
          active={activeFilter === label}
          onClick={() => setActiveFilter(label)}
        />
      ))}
 
   <button
      className="text-[#1A1A1A] border border-[#D9D9D9] rounded-full px-2 py-1 text-sm font-normal flex items-center justify-center"
      aria-label="Dropdown"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
   
    </div>

       <div className="text-left flex gap-2 items-start">
        
    
    <button
      className="border border-[#D9D9D9] rounded-full p-2 flex items-center justify-center"
      aria-label="Filter"
    >
      <svg
        className="w-4 h-4 text-[#1A1A1A]"
        fill="none"
        stroke="#1A1A1A"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <line x1="4" y1="21" x2="4" y2="14"></line>
        <line x1="4" y1="10" x2="4" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12" y2="3"></line>
        <line x1="20" y1="21" x2="20" y2="16"></line>
        <line x1="20" y1="12" x2="20" y2="3"></line>
        <line x1="1" y1="14" x2="7" y2="14"></line>
        <line x1="9" y1="8" x2="15" y2="8"></line>
        <line x1="17" y1="16" x2="23" y2="16"></line>
      </svg>
    </button>
    <button
      className="flex items-center border border-[#D9D9D9] rounded-full px-4 py-1 text-sm font-normal text-[#1A1A1A]"
      aria-label="Sort by"
    >
      <span className="text-[#999999] mr-1">Sort by:</span>
      <span className="font-semibold">Highest Price</span>
    </button>
      </div>
  </div>
</section>
  );
};

export default FilterGroup;
