const Header = ({ logo, navLink = [], nav_btns = [] }) => { // 1. nav_btns deb qabul qilamiz
  return (
    <header className="w-full bg-white">
      <div className="max-w-[1200px] mx-auto h-[80px] flex items-center justify-between px-4">
        
        {/* Logotip qismi */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img className="h-[36px]" src={logo} alt="LaslesVPN Logo" />
          <span className="font-bold text-[20px] text-[#0B132A] hidden sm:block">LaslesVPN</span>
        </div>

        {/* Navigatsiya linklari */}
        <nav className="hidden lg:block">
          <ul className="flex gap-10">
            {navLink?.map((item, index) => ( // 2. Optional chaining (?) xavfsizlik uchun
              <li key={index}>
                <a 
                  href={item.link} 
                  className="text-[#4F5665] font-medium hover:text-[#F53838] transition-all"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Tugmalar qismi */}
        <div className="flex items-center gap-6">
          {/* 3. btns.map emas, nav_btns.map deb yozamiz */}
          {nav_btns?.map((btn, index) => (
            <button 
              key={index}
              className={`font-bold transition-all ${
                index === 1 
                ? "px-10 py-3 border border-[#F53838] text-[#F53838] rounded-full hover:bg-[#F53838] hover:text-white" 
                : "text-[#0B132A] hover:text-[#F53838]"
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};

export default Header;