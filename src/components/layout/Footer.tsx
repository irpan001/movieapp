import React from 'react'

const Footer = () => {
  return (
    <div className="flex flex-col justify-start sm:flex-row sm:justify-between gap-2 bg-black pt-6 px-4 sm:px-[140px] sm:py-10 pb-8">
      <div className='flex items-center gap-1'>
        <img src="/icon/icon-tv.svg" alt="icon-tv" className='w-7 sm:w-10' />
        <div className='text-[#FDFDFD] font-semibold text-[20px] sm:text-[28px]'>Movie</div>
      </div>
      <p className='text-[#535862] font-normal text-sm'>Copyright ©2025 Movie Explorer</p>
    </div>
  )
}

export default Footer