
import React, { useEffect, useState } from 'react';
import { Denomination } from '../types';

interface ResultModalProps {
  amount: Denomination | null;
  wish: string;
  onClose: () => void;
  isLoading: boolean;
}

const ResultModal: React.FC<ResultModalProps> = ({ amount, wish, onClose, isLoading }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (amount || isLoading) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [amount, isLoading]);

  if (!visible) return null;

  const formattedAmount = amount ? new Intl.NumberFormat('vi-VN').format(amount) + 'đ' : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm transition-opacity duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden transform transition-all animate-[bounceIn_0.5s_ease-out]">
        <div className="bg-red-600 p-8 text-center text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-yellow-400 text-2xl"
          >
            ✕
          </button>
          
          <h2 className="text-3xl font-bold mb-2 font-cursive text-yellow-400">Chúc Mừng Năm Mới!</h2>
          <div className="w-24 h-24 bg-yellow-500 rounded-full mx-auto my-6 flex items-center justify-center shadow-lg border-4 border-yellow-200">
             <span className="text-red-600 text-4xl">🧧</span>
          </div>
        </div>

        <div className="p-8 text-center bg-white">
          {isLoading ? (
            <div className="flex flex-col items-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mb-4"></div>
              <p className="text-gray-600 italic">Đang bốc thăm may mắn...</p>
            </div>
          ) : (
            <>
              <p className="text-lg text-gray-600 mb-2 font-medium">Bạn đã nhận được phong bao</p>
              <h3 className="text-5xl font-black text-red-600 mb-6 drop-shadow-sm">{formattedAmount}</h3>
              
              <div className="bg-red-50 p-6 rounded-2xl border-l-4 border-red-600 italic mb-8 relative">
                 <span className="absolute -top-3 left-4 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Lời chúc</span>
                 <p className="text-gray-800 text-lg leading-relaxed">"{wish}"</p>
              </div>

              <button 
                onClick={onClose}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full transition-colors shadow-lg active:translate-y-1"
              >
                Nhận Lộc Ngay
              </button>
            </>
          )}
        </div>
      </div>
      
      {/* CSS for custom bounce animation */}
      <style>{`
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default ResultModal;
