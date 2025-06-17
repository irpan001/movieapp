import React, { useState, useEffect } from "react"
import type { HeaderProps, NavItems } from "../../types/header";
import SearchBar from "../container/SeacrhBar";
import { Link } from "react-router-dom";


const Navbar: React.FC<HeaderProps> = ({ navItems }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    }
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  })

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 ${isScrolled && 'bg-[#0A0D12]/60 backdrop-blur-md'}`}>
      <div className='py-[18px] px-[16px] md:py-[22px] md:px-[140px] flex items-center justify-between'>
        {/* icon logo left */}
        <div className="flex items-center justify-start gap-20">
          <div className='flex items-center gap-1'>
            <img src="/icon/icon-tv.svg" alt="icon-tv" className='w-7 sm:w-10' />
            <div className='text-[#FDFDFD] font-semibold text-[20px] sm:text-[28px]'>Movie</div>
          </div>
          {/* nav */}
          <nav className="hidden sm:flex items-center gap-12 text-md font-normal text-white">
            {navItems.map((item: NavItems) => (
              <Link key={item.label} to={item.path} className="hover:underline">
                {item.label}
              </Link>
            ))}
          </nav>

        </div>
        {/* icon logo Right */}
        <div className='flex items-center gap-6 sm:hidden'>
          <img src="/icon/icon-search-mobile.svg" alt="icon-search-mobile" className='w-6' />
          <img src="/icon/icon-list-mobile.svg" alt="icon-search-mobile" className='w-6' />
        </div>
        <SearchBar />
      </div>
    </div>
  )
}

export default Navbar