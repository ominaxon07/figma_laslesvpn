const Testimonials = ({ items }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-[35px] font-bold text-[#0B132A] mb-4">
            Trusted by Thousands of Happy Customer
          </h2>
          <p className="text-[#4F5665] max-w-[550px] mx-auto">
            These are the stories of our customers who have joined us with great pleasure when using this crazy feature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {items.map((item) => (
            <div 
              key={item.id} 
              className={`p-8 rounded-xl border-2 transition-all ${
                item.id === 1 ? 'border-[#F53838]' : 'border-[#DDDDDD]'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  {/* Bu yerda placeholder o'rniga item.img qo'shildi */}
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-[50px] h-[50px] rounded-full object-cover border" 
                  />
                  <div className="text-left">
                    <h4 className="font-bold text-[#0B132A]">{item.name}</h4>
                    <p className="text-[12px] text-[#4F5665]">{item.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span>{item.rating}</span>
                  <span className="text-orange-400">★</span>
                </div>
              </div>
              <p className="text-left text-[#0B132A] leading-relaxed">
                {item.comment}
              </p>
            </div>
          ))}
        </div>

        {/* Slayder tugmalari va pagination */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2 items-center">
            <span className="w-10 h-4 bg-[#F53838] rounded-full"></span>
            <span className="w-4 h-4 bg-[#DDE0E4] rounded-full"></span>
            <span className="w-4 h-4 bg-[#DDE0E4] rounded-full"></span>
            <span className="w-4 h-4 bg-[#DDE0E4] rounded-full"></span>
          </div>
          <div className="flex gap-4">
            <button className="w-14 h-14 border-2 border-[#F53838] text-[#F53838] rounded-full hover:bg-[#F53838] hover:text-white transition-all flex items-center justify-center">
              ←
            </button>
            <button className="w-14 h-14 border-2 border-[#F53838] bg-[#F53838] text-white rounded-full shadow-lg shadow-red-200 flex items-center justify-center">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;