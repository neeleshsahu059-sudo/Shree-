
import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const NeonButton: React.FC<Props> = ({ children, className = "", ...props }) => {
  return (
    <button
      {...props}
      className={`
        relative group overflow-hidden
        px-12 py-4 
        bg-gradient-to-b from-white via-gray-100 to-gray-300
        text-pink-600 font-extrabold rounded-2xl
        shadow-[0_10px_0_rgb(180,180,180),0_15px_25px_rgba(0,0,0,0.5)]
        active:shadow-[0_4px_0_rgb(150,150,150),0_8px_15px_rgba(0,0,0,0.5)]
        active:translate-y-[6px]
        transition-all duration-75
        text-xl tracking-tight uppercase
        ${className}
      `}
    >
      {/* Glossy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
      
      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-sm">
        {children}
      </span>
    </button>
  );
};
