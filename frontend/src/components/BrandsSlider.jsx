const BrandsSlider = () => {
  const brands = [...Array(7)];
  return (
    <div>
      <div className="w-full h-full bg-[#E4DCFE] flex items-center overflow-hidden">
        <div className="w-max px-3 py-3 flex slider-track">
          {[...brands, ...brands].map((_, i) => (
            <div
              key={i}
              className="bg-white w-[170px] h-20 rounded-lg mx-5 shrink-0 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandsSlider;
