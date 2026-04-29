const Subscribe = ({ data }) => {
  return (
    <section className="relative z-10 -mb-20 px-4"> {/* Footer ustiga chiqib turishi uchun -mb ishlatamiz */}
      <div className="max-w-[1200px] mx-auto bg-white rounded-xl shadow-2xl shadow-gray-200 p-8 md:p-14 flex flex-col md:flex-row items-center justify-between">
        
        <div className="text-center md:text-left mb-8 md:mb-0">
          <h2 className="text-[28px] md:text-[35px] font-bold text-[#0B132A] leading-tight max-w-[400px]">
            {data.title}
          </h2>
          <p className="text-[#4F5665] mt-4">
            {data.desc}
          </p>
        </div>

        <div>
          <button className="bg-[#F53838] text-white px-12 py-4 rounded-xl font-bold text-[16px] shadow-lg shadow-red-200 hover:bg-red-600 transition-all transform hover:scale-105">
            {data.btnText}
          </button>
        </div>

      </div>
    </section>
  );
};

export default Subscribe;