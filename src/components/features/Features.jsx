const Features = ({ image, title, desc, list }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20">
        
        {/* Rasm qismi */}
        <div className="w-full md:w-1/2">
          <img src={image} alt="Features" className="w-full h-auto" />
        </div>

        {/* Matn va ro'yxat qismi */}
        <div className="w-full md:w-1/2 text-left">
          <h2 className="text-[30px] md:text-[35px] font-bold text-[#0B132A] leading-tight mb-5">
            {title}
          </h2>
          <p className="text-[#4F5665] text-[16px] mb-8 leading-relaxed">
            {desc}
          </p>
          
          {/* Imkoniyatlar ro'yxati */}
          <ul className="flex flex-col gap-4">
            {list.map((item, index) => (
              <li key={index} className="flex items-center gap-3 text-[#4F5665] text-[14px]">
                {/* Yashil galochka ikonasi */}
                <div className="w-5 h-5 rounded-full bg-[#2FAB73] flex items-center justify-center text-white text-[10px]">
                  ✔
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
};

export default Features;