import { BadgeCheck } from "lucide-react";

const Brands = () => {
  return (
    <div>
      <div className="mt-5">
        <div className="w-full h-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <p className="text-sm sm:text-lg">Original Brands</p>
            <BadgeCheck className="text-blue-400 w-5 h-5" />
          </div>
        </div>

        <div className="w-full h-full overflow-x-auto scroll-smooth my-5">
          <div className="h-full flex items-center flex-nowrap w-max gap-10 sm:gap-20">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="relative w-[100px] sm:w-[200px] h-[150px] sm:h-[250px] border border-gray-300 rounded-2xl"
              >
                <div className="absolute w-full h-[75px] sm:h-[150px] bg-[#E4DCFE] rounded-bl-[50%] rounded-br-[50%] rounded-tl-2xl rounded-tr-2xl"></div>
                <div className="absolute w-full h-[25px] sm:h-[50px] bg-[#6A60FA] bottom-0 rounded-bl-2xl rounded-br-2xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div />
    </div>
  );
};

export default Brands;
