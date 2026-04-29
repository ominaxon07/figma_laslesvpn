const Hero = ({ content, image }) => {
  return (
    <section className="max-w-[1200px] mx-auto px-4 py-10">
      {/* md:flex-row - kompyuterda yonma-yon, flex-col-reverse - mobilda rasm tepada */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        
        {/* Matn qismi */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-[32px] md:text-[50px] font-medium text-[#0B132A] leading-tight mb-5">
            {content.title}
          </h1>
          <p className="text-[#4F5665] text-[16px] mb-8 max-w-[500px] mx-auto md:mx-0">
            {content.desc}
          </p>
          <button className="bg-[#F53838] text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-red-200">
            {content.btnText}
          </button>
        </div>

        {/* Rasm qismi */}
        <div className="w-full md:w-1/2">
          <img src={image} alt="Hero" className="w-full h-auto" />
        </div>

      </div>
    </section>
  );
};

export default Hero;