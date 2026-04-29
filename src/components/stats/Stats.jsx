const Stats = ({ items }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-xl shadow-gray-100 py-10 flex flex-col md:flex-row items-center justify-around gap-10 md:gap-0">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center gap-5 w-full justify-center ${
              index !== items.length - 1 ? "md:border-r md:border-gray-200" : ""
            }`}
          >
            <div className="w-[50px] h-[50px] bg-[#FFECEC] rounded-full flex items-center justify-center text-[#F53838] text-xl">
              {item.icon}
            </div>
            <div>
              <h3 className="text-[25px] font-bold text-[#0B132A] leading-none">
                {item.count}
              </h3>
              <p className="text-[#4F5665] text-[18px]">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
