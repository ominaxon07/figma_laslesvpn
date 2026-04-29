import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'; // Iconlarni import qilish

const Footer = ({ logo, menu }) => {
  return (
    <footer className="bg-[#F8F8F8] pt-44 pb-20">
      <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Chap tomon: Logotip va Ma'lumot */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 mb-6">
            <img src={logo} alt="LaslesVPN" className="h-10" />
            <span className="font-bold text-[20px]">LaslesVPN</span>
          </div>
          <p className="text-[#4F5665] leading-relaxed max-w-[340px] mb-8">
            <span className="font-medium">LaslesVPN</span> is a private virtual network that has unique features and has high security.
          </p>
          
          {/* Ijtimoiy tarmoq piktogrammalari */}
          <div className="flex gap-4 mb-8">
            <div className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#F53838] cursor-pointer hover:bg-[#F53838] hover:text-white transition-all">
              <FaFacebookF />
            </div>
            <div className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#F53838] cursor-pointer hover:bg-[#F53838] hover:text-white transition-all">
              <FaTwitter />
            </div>
            <div className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-[#F53838] cursor-pointer hover:bg-[#F53838] hover:text-white transition-all">
              <FaInstagram />
            </div>
          </div>
          
          <p className="text-[#AFB5C0]">©2020LaslesVPN</p>
        </div>

        {/* O'ng tomon: Menyular */}
        <div className="md:col-span-7 grid grid-cols-3 gap-4">
          {menu.map((item, idx) => (
            <div key={idx}>
              <h4 className="font-bold text-[#0B132A] mb-6 text-[18px]">{item.title}</h4>
              <ul className="space-y-4">
                {item.links.map((link, i) => (
                  <li key={i} className="text-[#4F5665] cursor-pointer hover:text-[#F53838] transition-colors">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </footer>
  );
};

export default Footer;