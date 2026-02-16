
import React, { useState, useCallback, useEffect } from 'react';
import { Denomination, LixiResult } from './types';
import { generateNewYearWish } from './services/geminiService';
import Envelope from './components/Envelope';
import ResultModal from './components/ResultModal';

const App: React.FC = () => {
  const [results, setResults] = useState<LixiResult[]>([]);
  const [currentResult, setCurrentResult] = useState<LixiResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [envelopes, setEnvelopes] = useState<{ id: number; opened: boolean }[]>([]);

  // Initialize envelopes
  useEffect(() => {
    const initialEnvelopes = Array.from({ length: 9 }).map((_, i) => ({
      id: i,
      opened: false,
    }));
    setEnvelopes(initialEnvelopes);
  }, []);

  /**
   * Logic bốc thăm có trọng số:
   * 50.000 VNĐ: 50% cơ hội
   * 100.000 VNĐ: 30% cơ hội
   * 150.000 VNĐ: 15% cơ hội
   * 200.000 VNĐ: 5% cơ hội
   */
  const getWeightedRandomDenomination = (): Denomination => {
    const random = Math.random();
    if (random < 0.5) return 50000;      // 0% -> 50%
    if (random < 0.8) return 100000;     // 50% -> 80%
    if (random < 0.95) return 150000;    // 80% -> 95%
    return 200000;                       // 95% -> 100%
  };

  const handlePickLixi = useCallback(async (envelopeId: number) => {
    if (isProcessing) return;

    setIsProcessing(true);
    
    // Sử dụng logic bốc thăm có trọng số mới
    const randomAmount = getWeightedRandomDenomination();
    
    try {
      // Generate wish via Gemini
      const wish = await generateNewYearWish(randomAmount);
      
      const newResult: LixiResult = {
        id: `res-${Date.now()}`,
        amount: randomAmount,
        wish: wish,
        timestamp: Date.now(),
      };

      // Mark envelope as opened
      setEnvelopes(prev => prev.map(env => env.id === envelopeId ? { ...env, opened: true } : env));
      
      setCurrentResult(newResult);
      setResults(prev => [newResult, ...prev]);
    } catch (err) {
      console.error("Failed to pick lixi", err);
    } finally {
      setIsProcessing(false);
    }
  }, [isProcessing]);

  const closeResult = () => {
    setCurrentResult(null);
  };

  const resetGame = () => {
    setEnvelopes(prev => prev.map(env => ({ ...env, opened: false })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-red-100 flex flex-col items-center pb-20 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 md:w-64 md:h-64 bg-yellow-400 opacity-20 blur-3xl -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 md:w-80 md:h-80 bg-red-600 opacity-10 blur-3xl translate-x-1/3 translate-y-1/3 rounded-full"></div>

      {/* Header Section */}
      <header className="w-full pt-12 pb-8 text-center relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-black text-red-600 mb-2 font-cursive drop-shadow-md">
          Lì Xì May Mắn
        </h1>
        <p className="text-gray-600 text-lg md:text-xl font-medium max-w-xl mx-auto">
          Chọn một bao lì xì để nhận những phần quà hấp dẫn và lời chúc Tết ý nghĩa từ AI!
        </p>
        
        <div className="flex justify-center mt-6 gap-4 flex-wrap">
          {[50, 100, 150, 200].map((val) => (
            <span key={val} className="px-3 py-1 bg-yellow-400/20 text-red-700 rounded-full text-sm font-bold border border-yellow-500/30">
              {val}k VNĐ
            </span>
          ))}
        </div>
        <p className="text-xs text-red-400 mt-4 italic opacity-70">* Mệnh giá nhỏ có tỷ lệ xuất hiện cao hơn để đảm bảo ngân sách lì xì của bạn 😉</p>
      </header>

      {/* Main Grid */}
      <main className="container max-w-5xl mx-auto px-4 mt-8 relative z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-12 justify-items-center">
          {envelopes.map((env) => (
            <Envelope 
              key={env.id} 
              onClick={() => handlePickLixi(env.id)}
              disabled={env.opened || isProcessing}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-16 flex flex-col md:flex-row justify-center items-center gap-4">
            <button 
                onClick={resetGame}
                className="px-8 py-3 bg-white text-red-600 border-2 border-red-600 rounded-full font-bold hover:bg-red-50 transition-colors shadow-sm"
            >
                Đặt lại bao lì xì
            </button>
        </div>
      </main>

      {/* History Sidebar/Section */}
      {results.length > 0 && (
        <section className="container max-w-4xl mx-auto px-4 mt-20 relative z-10">
            <div className="bg-white/80 backdrop-blur rounded-3xl p-6 md:p-8 shadow-xl border border-white">
                <h3 className="text-2xl font-bold text-red-600 mb-6 flex items-center gap-2">
                    <span className="text-3xl">🏮</span> Lịch sử nhận lộc
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                    {results.map((res) => (
                        <div key={res.id} className="bg-red-50/50 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-red-100">
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <span className="text-2xl font-black text-red-600">
                                        {new Intl.NumberFormat('vi-VN').format(res.amount)}đ
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(res.timestamp).toLocaleTimeString('vi-VN')}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700 italic">"{res.wish}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
      )}

      {/* Modals */}
      <ResultModal 
        amount={currentResult?.amount || null} 
        wish={currentResult?.wish || ''} 
        onClose={closeResult} 
        isLoading={isProcessing && !currentResult}
      />

      {/* Footer Decoration */}
      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>© 2025 Lì Xì Tết AI. Chúc mừng năm mới Quý Tỵ.</p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f87171;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
