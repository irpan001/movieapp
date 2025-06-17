import React from 'react'

const SearchBar = () => {
  return (
    <div className='hidden sm:flex items-center bg-[#252B37] rounded-2xl border border-[#717680]'>
      <div className="flex items-center gap-2 p-4">
        <img src="/icon/icon-search.svg" alt="search" className="w-6" />
        <input type="text" placeholder="Search Movie" className="text-md font-normal text-[#717680]" />
      </div>
    </div>
  )
}

export default SearchBar