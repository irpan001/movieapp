import React from 'react';
import type { ButtonProps } from './Button.interface';
import clsx from 'clsx';

const Button: React.FC<ButtonProps> = ({ title, color = 'red', iconSrc, onClick, className }) => {
  const baseStyles = 'rounded-full py-2 flex items-center justify-center gap-2 h-[44px] w-full sm:h-[52px] sm:w-[230px]';

  const colorStyles = {
    red: 'bg-[#961200] text-[#FDFDFD] hover:bg-[#96120050]',
    grey: 'bg-[#181D27] text-[#FDFDFD] hover:bg-[#181D2750]',
  }[color];

  return (
    <button
      onClick={onClick}
      className={clsx(baseStyles, colorStyles, className)}
    >
      <p className="text-sm font-semibold">{title}</p>
      {iconSrc && <img src={iconSrc} alt="icon" className="w-[18px]" />}
    </button>
  );
};

export default Button;