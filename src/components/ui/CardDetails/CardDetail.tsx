import React from 'react';
import type { CardItemProps } from './Card.interface';

const CardItem: React.FC<CardItemProps> = ({ iconSrc, label, value }) => {
  return (
    <div className='grid col-span-1 bg-black border border-[#252B37] rounded-2xl gap-3'>
      <div className='flex flex-col items-center justify-center gap-1 p-4'>
        <img src={iconSrc} alt="icon-start" className='w-6' />
        <div className='flex flex-col items-center justify-center'>
          <p className='text-xs font-normal text-[#D5D7DA]'>{label}</p>
          <p className='text-lg font-semibold text-[#FDFDFD]'>{value}</p>
        </div>
      </div>
    </div>
  );
};

export default CardItem;
