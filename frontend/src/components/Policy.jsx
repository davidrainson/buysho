import { Banknote, BanknoteArrowDown, Box } from "lucide-react";

const Policy = () => {
  return (
    <div className="">
      <div className="bg-[#FDEEFA] w-full flex items-center h-[76px] p-2 sm:px-5 sm:py-4 ">
        <div className="w-full h-full border border-[#DC94D0] flex items-center justify-between lg:justify-around px-2 rounded-lg bg-white">
          <div className="flex gap-2 items-center ">
            <Box />
            <p className="text-[10px] sm:text-sm lg:text-lg">
              Quality Products
            </p>
          </div>
          <div className="flex gap-2 items-center ">
            <Banknote />
            <p className="text-[10px] sm:text-sm lg:text-lg">
              Cash on Delivery
            </p>
          </div>
          <div className="flex gap-2 items-center ">
            <BanknoteArrowDown />
            <p className="text-[10px] sm:text-sm lg:text-lg ">Lowest Price</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Policy;
