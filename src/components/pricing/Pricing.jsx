import React from 'react';
import { FaCheck } from 'react-icons/fa'; // Yashil check ikonkasini import qilish

const Pricing = ({ plans }) => {
  return (
    <section className="py-20 bg-[#F8F8F8]">
      <div className="max-w-[1200px] mx-auto px-4 text-center">
        <h2 className="text-[35px] font-bold text-[#0B132A] mb-4">Choose Your Plan</h2>
        <p className="text-[#4F5665] mb-16 max-w-[550px] mx-auto">
          Let's choose the package that is best for you and explore it happily and cheerfully.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-xl p-12 border-2 flex flex-col items-center transition-all ${
                plan.isRecommended ? 'border-[#F53838]' : 'border-[#DDDDDD]'
              }`}
            >
              {/* Yuqoridagi quti rasmi uchun joy */}
              <div className="mb-8 w-[145px] h-[165px] bg-orange-100 flex items-center justify-center rounded-lg">
                <span className="text-4xl text-orange-400">📦</span>
              </div>

              <h3 className="text-lg font-bold text-[#0B132A] mb-8">{plan.title}</h3>

              {/* Xususiyatlar ro'yxati ikonka bilan */}
              <ul className="flex-grow space-y-4 mb-12">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-[#4F5665]">
                    <FaCheck className="text-[#2FAB73]" /> {/* Yashil rangdagi check */}
                    <span className="text-[14px]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Narx va tugma */}
              <div className="mt-auto">
                <p className="text-[25px] font-bold text-[#0B132A] mb-4">{plan.price}</p>
                <button 
                  className={`px-11 py-3 rounded-full font-bold border-2 transition-all ${
                    plan.isRecommended 
                    ? 'bg-[#F53838] text-white border-[#F53838] shadow-lg shadow-red-200' 
                    : 'bg-white text-[#F53838] border-[#F53838] hover:bg-[#F53838] hover:text-white'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;