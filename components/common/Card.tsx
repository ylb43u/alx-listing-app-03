// components/common/Card.tsx
import React from 'react';
import { PropertyProps } from '@/interfaces';
import Image from 'next/image';
import { CONFIG } from '@/constants';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBath, faBed, faGem, faUserFriends } from '@fortawesome/free-solid-svg-icons';

const Card: React.FC<{property:PropertyProps}> = ({property}) => {
  return (
    <div className="max-w-sm mx-auto rounded-xl overflow-hidden shadow-lg">
   <div className="relative">
    <Image alt="Aerial view of Villa Arrecife Beach House with pool, deck, and surrounding greenery by the sea" className="w-full h-auto rounded-xl object-cover" height="280" src={CONFIG.DEFAULT_IMAGE} width="400"/>
    <div className="absolute top-3 left-3 bg-[#3AB0FF] text-white text-xs font-semibold px-3 py-1 rounded-md flex items-center space-x-1">     
      <FontAwesomeIcon icon={faGem} className="text-[10px]" />
     <span>
      60% Off
     </span>
    </div>
   </div>
   <div className="flex flex-wrap gap-2 mt-3 px-3">
    {
      property.category.map(cat => (
        <button className="text-[10px] font-semibold text-[#4B5563] bg-[#F3F4F6] rounded-full py-1 px-3" type="button">
     {cat}
    </button>
      ))
    }
   
   </div>
   <div className="px-3 mt-3">
    <div className="flex items-center justify-between">
     <h2 className="text-base font-semibold text-[#111827] leading-tight">
      {property.name}
     </h2>
     <div className="flex items-center space-x-1">
      <svg className="w-4 h-4 text-[#FBBF24]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
       <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.388 2.462a1 1 0 00-.364 1.118l1.287 3.974c.3.922-.755 1.688-1.54 1.118l-3.388-2.462a1 1 0 00-1.175 0l-3.388 2.462c-.784.57-1.838-.196-1.539-1.118l1.287-3.974a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z">
       </path>
      </svg>
      <span className="text-sm font-semibold text-[#111827]">
       {property.rating}
      </span>
     </div>
    </div>
    <p className="text-xs text-[#6B7280] mt-1">
     {`${property.address.state} ${property.address.city} ${property.address.country}`}
    </p>
    <div className="flex items-center space-x-4 mt-3 text-[#6B7280] text-xs font-medium">
     <div className="flex items-center space-x-1">      
       <FontAwesomeIcon icon={faBed} className="text-sm" />
      <span>
       {property.offers.bed}
      </span>
     </div>
     <div className="flex items-center space-x-1">      
      <FontAwesomeIcon icon={faBath} className="text-sm" />
      <span>
       {property.offers.shower}
      </span>
     </div>
     <div className="flex items-center space-x-1">      
        <FontAwesomeIcon icon={faUserFriends} className="text-sm" />
      <span>
       {property.offers.occupants}
      </span>
     </div>
    </div>
    <div className="mt-3 flex justify-end">
     <span className="text-lg font-semibold text-[#111827]">
      ${property.price}
     </span>
     <span className="text-sm font-medium text-[#6B7280] ml-1">
      /n
     </span>
    </div>
   </div>
  </div>
  );
};

export default Card;
