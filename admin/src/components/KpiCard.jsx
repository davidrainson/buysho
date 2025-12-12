const KpiCard = ({ title, value, Icon, bgClass, textClass = "text-white" }) => {
  return (
    <div
      className={`flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-5 rounded w-full h-30 ${bgClass} shadow cursor-pointer hover:scale-95 transition-all duration-200 rounded-lg`}
    >
      <div className="p-3 rounded-lg bg-white/10">
        <Icon className={`w-4 h-4 lg:w-6 lg:h-6 ${textClass}`} />
      </div>
      <div className="flex gap-2  flex-col items-center ">
        <p className="text-xs lg:text-lg text-white ">{title}</p>
        <p className="text-xs lg:text-sm text-white">{value}</p>
      </div>
    </div>
  );
};

export default KpiCard;
