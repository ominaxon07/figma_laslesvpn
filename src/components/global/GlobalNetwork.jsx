const GlobalNetwork = ({ content, map, logos }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        
        {/* Matn qismi */}
        <div className="mb-16">
          <h2 className="text-[35px] font-bold text-[#0B132A] mb-4 leading-tight max-w-[450px] mx-auto">
            {content.title}
          </h2>
          <p className="text-[#4F5665] max-w-[550px] mx-auto">
            {content.desc}
          </p>
        </div>

        {/* Xarita divi */}
        <div className="mb-20">
          <img 
            src={map} 
            alt="Global Map" 
            className="w-full h-auto"
          />
        </div>

        {/* Logotiplar divi */}
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
          {logos.map((logo) => (
            <div key={logo.id} className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer">
              <img 
                src={logo.img} 
                alt={logo.name} 
                className="h-8 md:h-12 object-contain"
              />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default GlobalNetwork;