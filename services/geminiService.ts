
import { GoogleGenAI } from "@google/genai";
import { Denomination } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateNewYearWish = async (amount: Denomination): Promise<string> => {
  try {
    const formattedAmount = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Hãy tạo một lời chúc Tết Quý Tỵ 2025 (hoặc năm mới truyền thống) ngắn gọn, ý nghĩa và vui tươi cho một người vừa nhận được phong bao lì xì trị giá ${formattedAmount}. Lời chúc nên mang âm hưởng Tết Việt Nam, ấm áp và tràn đầy hy vọng. Chỉ trả về duy nhất nội dung lời chúc, không thêm bất kỳ văn bản nào khác.`,
      config: {
        temperature: 1,
        topP: 0.95,
        topK: 40,
      }
    });

    return response.text?.trim() || "Chúc mừng năm mới! Chúc bạn vạn sự như ý, an khang thịnh vượng!";
  } catch (error) {
    console.error("Error generating wish:", error);
    return "Chúc mừng năm mới! Chúc bạn một năm mới bình an, hạnh phúc và gặp thật nhiều may mắn!";
  }
};
