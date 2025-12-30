
import React from 'react';

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const NeonInput: React.FC<Props> = ({ error, className = "", ...props }) => {
  return (
    <div className="w-full max-w-xs flex flex-col items-center gap-2 mb-4">
      <input
        {...props}
        className={`w-full px-6 py-4 bg-white/10 border-none outline-none rounded-2xl text-white text-center text-lg placeholder:text-white/40 backdrop-blur-md focus:bg-white/20 transition-all ${className}`}
      />
      {error && <span className="text-red-500 font-semibold text-sm drop-shadow-md">{error}</span>}
    </div>
  );
};
