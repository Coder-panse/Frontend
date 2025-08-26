import React from "react";
import { FiSearch, FiShoppingCart } from "react-icons/fi";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { IoOptionsOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div>
      <div className="bg-[#343a40] text-white flex justify-between px-[5%] py-2">
        <div className="flex gap-10">
          <p>Welcome to Our store Multikart</p>
          <p>Call Us: 123-456-7890</p>
        </div>
        <div>
          <p>My Account</p>
        </div>
      </div>

      <nav className="flex justify-between mx-[4%] ">
        <div className="max-w-7xl my-5 flex items-center justify-between px-4 py-5">
          {/* Left Section - Logo */}
          <div className="flex items-center gap-8">
            <HiOutlineMenuAlt2 className="text-4xl text-gray-700 cursor-pointer" />
            <img className="w-[180px]" src="https://themes.pixelstrap.com/multikart/assets/images/logo.png" alt="" />
          </div>

         </div>

         <div className="flex items-center gap-12 text-lg font-light">
            <ul className="flex gap-12">
              <li>Home</li>
              <div>
                <li className="relative">
                  Feature
                  <p className="px-2 absolute bg-amber-600 text-white left-7 bottom-7 text-sm" >new</p>
                </li>
              </div>
              <li>Shop</li>
              <li>Product</li>
              <li>Pages</li>
              <li>Blog</li>
            </ul>
            <div className="flex gap-12 items-center">
              <FiSearch size={25}/>
              <IoOptionsOutline size={25}/>
              <div className="relative">
                <FiShoppingCart size={25} />
                <span className="bg-amber-600 text-white text-sm px-2 py-1 rounded-full -top-4 -right-3 absolute">2</span>
              </div>
            </div>
          </div>
      </nav>
    </div>
  );
};

export default Navbar;
