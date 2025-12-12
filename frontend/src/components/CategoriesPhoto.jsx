import React from "react";
import { NavLink } from "react-router-dom";

const CategoriesPhoto = () => {
  return (
    <div>
      <div className="w-full h-full flex items-center justify-between overflow-x-auto scroll-smooth gap-10 my-5">
        <NavLink to="/photo">
          <div className="flex flex-col items-center gap-2.5 sm:gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img
                className="w-3/4 h-3/4"
                src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/photo-frames.png"
                alt="photo-frames"
              />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg text-center sm:leading-7 leading-4 hover:text-pink-400 duration-200 transition-all">
              Photo Frames
            </p>
          </div>
        </NavLink>
        <NavLink to="/men">
          <div className="flex flex-col items-center gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img className="w-3/4 h-3/4" src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/men%20(1).png" alt="men" />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg hover:text-pink-400 duration-200 transition-all">
              Men
            </p>
          </div>
        </NavLink>
        <NavLink to="/women">
          <div className="flex flex-col items-center gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img className="w-3/4 h-3/4" src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/women.png" alt="women" />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg hover:text-pink-400 duration-200 transition-all">
              Women
            </p>
          </div>
        </NavLink>
        <NavLink to="/kids">
          <div className="flex flex-col items-center gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img className="w-3/4 h-3/4" src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/kids.png" alt="kids" />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg hover:text-pink-400 duration-200 transition-all">
              Kids
            </p>
          </div>
        </NavLink>
        <NavLink to="/footwear">
          <div className="flex flex-col items-center gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img className="w-3/4 h-3/4" src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/footwear.png" alt="Footwear" />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg hover:text-pink-400 duration-200 transition-all">
              Footwear
            </p>
          </div>
        </NavLink>
        <NavLink to="/kitchen">
          <div className="flex flex-col items-center gap-5 text-xl">
            <div className="bg-[#FDEEFA] border border-[#DC94D0] rounded-tl-[50%] rounded-tr-[50%] w-[70px] h-[70px]  sm:w-[200px] sm:h-[200px] flex items-center justify-center">
              <img
                className="w-3/4 h-3/4"
                src="https://fkkfeapfqknbxsajyhna.supabase.co/storage/v1/object/public/Buysho/kitchen.png"
                alt="photo-frames"
              />
            </div>
            <p className="text-gray-600 text-sm sm:text-lg  hover:text-pink-400 duration-200 transition-all">
              Kitchen
            </p>
          </div>
        </NavLink>
      </div>
    </div>
  );
};

export default CategoriesPhoto;
