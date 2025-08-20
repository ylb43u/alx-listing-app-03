import { faSearch, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const Header = ()=>{
    return (
        <>
        <header className="flex items-center justify-between px-6 py-4">
   <div className="flex items-center space-x-2">
    <span className="font-black text-2xl select-none">
     alx
    </span>
   </div>
   <form action="#" className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm max-w-4xl w-full mx-6" role="search">
    <div className="flex flex-col border-r border-gray-300 px-4 py-2 w-1/4 min-w-[120px]">
     <label className="text-xs text-gray-600 font-normal select-none" htmlFor="location">
      Location
     </label>
     <input className="outline-none text-sm text-gray-700 placeholder-gray-400" id="location" name="location" placeholder="Search htmlFor destination" type="search"/>
    </div>
    <div className="flex flex-col border-r border-gray-300 px-4 py-2 w-1/5 min-w-[90px]">
     <label className="text-xs text-gray-600 font-normal select-none" htmlFor="checkin">
      Check in
     </label>
     <input className="outline-none text-sm text-gray-700 placeholder-gray-400" id="checkin" name="checkin" placeholder="Add date" readOnly type="text"/>
    </div>
    <div className="flex flex-col border-r border-gray-300 px-4 py-2 w-1/5 min-w-[90px]">
     <label className="text-xs text-gray-600 font-normal select-none" htmlFor="checkout">
      Check out
     </label>
     <input className="outline-none text-sm text-gray-700 placeholder-gray-400" id="checkout" name="checkout" placeholder="Add date" readOnly type="text"/>
    </div>
    <div className="flex flex-col px-4 py-2 w-1/5 min-w-[90px]">
     <label className="text-xs text-gray-600 font-normal select-none" htmlFor="people">
      People
     </label>
     <input className="outline-none text-sm text-gray-700 placeholder-gray-400" id="people" name="people" placeholder="Add guest" readOnly type="text"/>
    </div>
    <button aria-label="Search" className="ml-3 mr-2 bg-yellow-400 hover:bg-yellow-500 transition-colors rounded-full p-3 flex items-center justify-center" type="submit">     
     <FontAwesomeIcon icon={faSearch} className="text-sm text-white" />
    </button>
   </form>
   <button aria-label="User profile" className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">    
        <FontAwesomeIcon icon={faUser} className="text-white text-lg" />
   </button>
  </header>
  <nav className="flex items-center space-x-8 px-6 py-2 overflow-x-auto border-t border-gray-200">
   <a className="flex flex-col items-center text-gray-700 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Rooms with buildings and windows" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/7e39c3a1-4357-46be-46ce-d28bd35908f0.jpg" width="24"/>
    Rooms
   </a>
   <a className="flex flex-col items-center text-gray-700 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Mansion with a large house facade" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/30e47859-dcbb-49b9-b296-66e792012370.jpg" width="24"/>
    Mansion
   </a>
   <a className="flex flex-col items-center text-gray-700 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Countryside with a barn and trees" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/49ccb80e-4397-4d59-7ab8-2bac7a97d7ce.jpg" width="24"/>
    Countryside
   </a>
   <a className="flex flex-col items-center text-green-700 text-xs min-w-[60px] shrink-0 border-b-2 border-green-700 pb-1" href="#">
    <img alt="Icon representing Villa with a modern house" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/79db0f6c-19b0-4f62-3bc2-ef76afc95e4a.jpg" width="24"/>
    Villa
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Tropical with palm trees" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/7a2c605d-79c9-4f3d-98bc-7d00800fb9d6.jpg" width="24"/>
    Tropical
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing New with a gift box" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/c65fab7c-f1de-4cf7-0c91-6360bb899ca6.jpg" width="24"/>
    New
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Amazing pool with a swimming pool" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/d3428913-328d-4514-9ffe-3bc0bbbadc07.jpg" width="24"/>
    Amazing pool
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Beach house with a beach umbrella and sun" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/d0c77622-5037-49ec-56d2-b9d906e4aa7c.jpg" width="24"/>
    Beach house
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Island with a small island and sun" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/0cf4fb99-ba66-4247-687c-651089a8cdc9.jpg" width="24"/>
    Island
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Camping with a tent" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/b5ec5f16-eeb7-4e71-b605-bbaec45ef12e.jpg" width="24"/>
    Camping
   </a>
   <a className="flex flex-col items-center text-gray-400 text-xs min-w-[60px] shrink-0" href="#">
    <img alt="Icon representing Apartment with a multi-story building" className="mb-1" height="24" src="https://storage.googleapis.com/a1aa/image/f0b086ab-20e0-4898-6b79-7e61b6c18e67.jpg" width="24"/>
    Apartment
   </a>
  </nav>
  </>
    )
}

export default Header;