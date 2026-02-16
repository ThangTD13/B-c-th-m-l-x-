
import React from 'react';

interface EnvelopeProps {
  onClick: () => void;
  disabled: boolean;
}

const Envelope: React.FC<EnvelopeProps> = ({ onClick, disabled }) => {
  return (
    <div 
      onClick={!disabled ? onClick : undefined}
      className={`relative w-32 h-48 md:w-40 md:h-60 cursor-pointer transition-transform duration-300 transform active:scale-90 ${disabled ? 'opacity-50 cursor-default' : 'hover:scale-105 animate-shake'}`}
    >
      {/* Red Envelope Body */}
      <div className="absolute inset-0 bg-red-600 rounded-lg shadow-2xl border-2 border-yellow-500 overflow-hidden">
        {/* Top Flap Pattern */}
        <div className="absolute top-0 left-0 w-full h-1/4 bg-red-700 rounded-b-full shadow-inner border-b border-yellow-400"></div>
        
        {/* Golden Decoration Circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 border-4 border-yellow-400 rounded-full flex items-center justify-center bg-red-600 shadow-lg">
          <span className="text-yellow-400 text-3xl md:text-4xl font-bold">福</span>
        </div>

        {/* Decorative Lines */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
          <div className="h-0.5 bg-yellow-400 w-full opacity-50"></div>
          <div className="h-0.5 bg-yellow-400 w-3/4 opacity-30"></div>
        </div>

        {/* Text Decoration */}
        <div className="absolute top-4 right-4 rotate-12">
           <span className="text-yellow-500 text-[10px] md:text-xs font-bold opacity-70">LÌ XÌ TẾT</span>
        </div>
      </div>
      
      {/* Shine Effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none rounded-lg"></div>
    </div>
  );
};

export default Envelope;
