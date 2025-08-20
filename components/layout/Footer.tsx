import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Footer = ()=>{
    return(
         <footer className="w-full bg-black">
    <div className="bg-[#4a9a7f] h-6 w-full"></div>
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="max-w-xl">
        <div className="flex items-center space-x-2 mb-4">
          <span className="text-white font-extrabold text-2xl leading-none select-none">alx</span>          
          <FontAwesomeIcon icon={faTimes} className="text-white text-xl" />
        </div>
        <p className="text-sm leading-relaxed text-[#d9d9d9]">
          ALX is a platform where travelers can discover and book unique, comfortable, and affordable lodging options worldwide. From cozy city apartments and tranquil countryside retreats to exotic beachside villas, ALX connects you with the perfect place to stay for any trip.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-x-20 gap-y-6 max-w-4xl">
        <div className="min-w-[140px]">
          <h3 className="text-[#d9d9d9] font-normal text-lg mb-3">Explore</h3>
          <ul className="text-sm space-y-1 text-[#bfbfbf]">
            <li>Apartments in Dubai</li>
            <li>Hotels in New York</li>
            <li>Villa in Spain</li>
            <li>Mansion in Indonesia</li>
          </ul>
        </div>
        <div className="min-w-[140px]">
          <h3 className="text-[#d9d9d9] font-normal text-lg mb-3">Company</h3>
          <ul className="text-sm space-y-1 text-[#bfbfbf]">
            <li>About us</li>
            <li>Blog</li>
            <li>Career</li>
            <li>Customers</li>
            <li>Brand</li>
          </ul>
        </div>
        <div className="min-w-[140px]">
          <h3 className="text-[#d9d9d9] font-normal text-lg mb-3">Help</h3>
          <ul className="text-sm space-y-1 text-[#bfbfbf]">
            <li>Support</li>
            <li>Cancel booking</li>
            <li>Refunds Process</li>
          </ul>
        </div>
      </div>
      <hr className="border-t border-[#2a2a2a] mt-10" />
      <p className="text-center text-xs text-[#7a7a7a] mt-6 max-w-lg mx-auto leading-relaxed">
        Some hotel requires you to cancel more than 24 hours before check-in. Details
        <a href="#" className="text-[#4a9a7f] hover:underline">here</a>
      </p>
      <div className="flex justify-center space-x-8 text-xs text-[#7a7a7a] mt-6 pb-6">
        <span>Terms of Service</span>
        <span>Policy service</span>
        <span>Cookies Policy</span>
      </div>
    </div>
  </footer>
    );
}

export default Footer;