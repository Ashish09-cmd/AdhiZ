import Button from "../ui/button";
import "iconify-icon";
import { IoIosArrowDown } from "react-icons/io";
import { IoSearchOutline } from "react-icons/io5";

const Header = () => {
  return (
    <>
      <header className="hidden md:block">
        <div className="container py-8 border-b-1 border-[#DADADC] font-dmSans ">
          {/* <img src="./assets/logo.svg" alt="" /> */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-32" >
              <div>
                <a href="/" className="logo">
                    <img src="./assets/logo.svg" alt="" />
                </a>
              </div>
              <div className="flex items-center gap-4">
                 <div>
                    <button className="flex items-center gap-2 px-4 py-3 text-sm font-medium font-dmSans bg-blue-500 text-white cursor-pointer">
                        EXPLORE COURSES
                    <IoIosArrowDown />
                    </button>  
                 </div>
                 <form action="#" method="GET" className="flex items-center border-1 border-[#DADADC] px-4 py-3 justify-between" >
                    <input type="text" placeholder="What will you learn?" id="searchInput" className="text-sm border-none  outline-0 w-full" />
                        <div className="searchIcon" id="search-icon">
                            <IoSearchOutline />
                        </div>
                    </form>
              </div>
            </div>
            <ul className="flex items-center gap-4">
              <li>
                <a href="/upcoming-classes" className="text-xs text-gray-700 font-medium ">UPCOMING CLASES</a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-700 font-medium ">EVENTS & NOTICES</a>
              </li>
              <li>
                <a href="#" className="text-xs text-gray-700 font-medium ">CONTACT</a>
              </li>
            </ul>
          </div>
        </div>    
      </header>     
    </>
  );
};

export default Header;
