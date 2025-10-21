
import { GoogleGenAI } from "@google/genai";
import type { SurveyResponse } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you might want to handle this more gracefully.
  // For this context, we assume the environment variable is set.
  console.warn("API_KEY for Gemini is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

// Helper to summarize data for the prompt
const summarizeDataForPrompt = (responses: SurveyResponse[]): string => {
    if (responses.length === 0) return "Không có dữ liệu.";

    const summary = {
        totalResponses: responses.length,
        difficulties: {} as Record<string, number>,
        learningMethods: {} as Record<string, number>,
        interestLevels: {} as Record<string, number>,
        realWorldAttitude: {} as Record<string, number>,
        aiToolUsage: {} as Record<string, number>,
        aiExpectations: {} as Record<string, number>,
    };

    for (const res of responses) {
        res.q1.forEach(item => { summary.difficulties[item] = (summary.difficulties[item] || 0) + 1; });
        summary.learningMethods[res.q2] = (summary.learningMethods[res.q2] || 0) + 1;
        summary.interestLevels[res.q3] = (summary.interestLevels[res.q3] || 0) + 1;
        summary.realWorldAttitude[res.q4] = (summary.realWorldAttitude[res.q4] || 0) + 1;
        summary.aiToolUsage[res.q5] = (summary.aiToolUsage[res.q5] || 0) + 1;
        res.q6.forEach(item => { summary.aiExpectations[item] = (summary.aiExpectations[item] || 0) + 1; });
    }
    
    // Convert counts to percentages for easier interpretation by the model
    const toPercent = (obj: Record<string, number>) => {
        const newObj: Record<string, string> = {};
        for(const key in obj){
            newObj[key] = `${((obj[key] / responses.length) * 100).toFixed(1)}%`;
        }
        return newObj;
    }

    return JSON.stringify({
        totalResponses: summary.totalResponses,
        difficulties_percent: toPercent(summary.difficulties),
        learningMethods_percent: toPercent(summary.learningMethods),
        interestLevels_percent: toPercent(summary.interestLevels),
        realWorldAttitude_percent: toPercent(summary.realWorldAttitude),
        aiToolUsage_percent: toPercent(summary.aiToolUsage),
        aiExpectations_percent: toPercent(summary.aiExpectations),
    }, null, 2);
};


export const generateInsights = async (responses: SurveyResponse[]): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key for Gemini is not configured.");
  }
  
  const dataSummary = summarizeDataForPrompt(responses);

  const prompt = `
    Bạn là một chuyên gia phân tích dữ liệu giáo dục. Dưới đây là dữ liệu tóm tắt từ một cuộc khảo sát với học sinh lớp 8 về việc học môn Toán, định dạng JSON.

    Dữ liệu tóm tắt:
    ${dataSummary}

    Dựa vào dữ liệu này, hãy thực hiện các yêu cầu sau bằng tiếng Việt:
    1.  **5 PHÁT HIỆN CHÍNH:** Nêu ra 5 điểm đáng chú ý nhất từ dữ liệu. Tập trung vào những tỷ lệ cao, những sự tương phản hoặc những thông tin có thể gây ngạc nhiên. Mỗi phát hiện cần ngắn gọn, rõ ràng.
    2.  **3 KHUYẾN NGHỊ HÀNH ĐỘNG:** Đề xuất 3 hành động cụ thể mà giáo viên hoặc nhà trường có thể thực hiện để cải thiện việc dạy và học Toán dựa trên các phát hiện trên. Các khuyến nghị phải mang tính xây dựng và khả thi.

    Hãy trình bày kết quả một cách chuyên nghiệp, sử dụng Markdown để định dạng (dùng **để in đậm tiêu đề** và * để tạo danh sách).
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("An error occurred while communicating with the AI model.");
  }
};
