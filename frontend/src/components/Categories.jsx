import { Baby, FireExtinguisher, Flame, Footprints, Image, UtensilsCrossed, Venus } from "lucide-react";
import React from "react";
import { Link, NavLink } from "react-router-dom";
const Categories = () => {
  return (
    <div className="">
      <div>
        <ul className="flex w-full h-max gap-10 justify-between items-center border-b border-gray-300 cursor-pointer overflow-auto py-5 ">
          <NavLink
            to="/photo"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-2"
          >
            <Image className="lg:w-5 lg:h-5" />
            <p className="">Photo Frames</p>
          </NavLink>
          <NavLink
            to="/men"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-2"
          >
            <Venus className="rotate-180 w-5 h-5" />
            Men
          </NavLink>
          <NavLink
            to="/women"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-2"
          >
            <Venus className="w-5 h-5" />
            Women
          </NavLink>
          <NavLink
            to="/kids"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-2"
          >
            <Baby />
            Kids
          </NavLink>
          <NavLink
            to="/footwear"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-2"
          >
            <Footprints />
            Footwear
          </NavLink>
          <NavLink
            to="/kitchen"
            className="hover:text-pink-400 duration-200 transition-all text-sm sm:text-lg text-center flex flex-col sm:flex-row items-center gap-3"
          >
            <UtensilsCrossed />
            Kitchen & Accessories
          </NavLink>
        </ul>
      </div>
    </div>
  );
};

export default Categories;
