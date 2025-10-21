
import type { SurveyResponse } from '../types';

function randBool(p: number): boolean {
  return Math.random() < p;
}

function pickWeightedSingle(optionsWithProb: { val: string; p: number }[]): string {
  const r = Math.random();
  let acc = 0;
  for (const o of optionsWithProb) {
    acc += o.p;
    if (r <= acc) return o.val;
  }
  return optionsWithProb[optionsWithProb.length - 1].val;
}

export function generateSampleResponses(n = 200): SurveyResponse[] {
  const responses: SurveyResponse[] = [];
  for (let i = 0; i < n; i++) {
    const q1: string[] = [];
    if (randBool(0.40)) q1.push("Hình học phẳng");
    if (randBool(0.65)) q1.push("Hình học không gian");
    if (randBool(0.50)) q1.push("Đại số (phương trình, bất phương trình)");
    if (randBool(0.45)) q1.push("Thống kê – Xác suất");

    const q2 = pickWeightedSingle([
      { val: "Nghe giảng & làm theo SGK", p: 0.70 },
      { val: "Học nhóm", p: 0.10 },
      { val: "Tự học qua video", p: 0.08 },
      { val: "Luyện tập qua ứng dụng/AI", p: 0.06 },
      { val: "Khác", p: 0.06 }
    ]);

    const q3 = pickWeightedSingle([
      { val: "Rất hứng thú", p: 0.35 },
      { val: "Khá hứng thú", p: 0.35 },
      { val: "Ít hứng thú/Không hứng thú", p: 0.30 }
    ]);

    const q4 = pickWeightedSingle([
      { val: "Hứng thú", p: 0.60 },
      { val: "Trung lập", p: 0.25 },
      { val: "Không hứng thú", p: 0.15 }
    ]);

    const q5 = pickWeightedSingle([
      { val: "Thường xuyên", p: 0.10 },
      { val: "Thỉnh thoảng", p: 0.35 },
      { val: "Ít khi/Chưa bao giờ", p: 0.55 }
    ]);

    const q6: string[] = [];
    if (randBool(0.75)) q6.push("Học sinh động — có tương tác");
    if (randBool(0.65)) q6.push("Hỗ trợ cá nhân hóa");
    if (randBool(0.60)) q6.push("Kết nối Toán với các môn STEM");
    if (randBool(0.30)) q6.push("Tự động tạo bài tập/đáp án");

    const suggestions = [
      "Muốn có video minh họa 3D cho hình không gian.",
      "Muốn bài tập theo trình độ cá nhân.",
      "Ứng dụng nên có chatbot giải thích bước làm."
    ];
    const q7 = (Math.random() < 0.4) ? suggestions[Math.floor(Math.random() * suggestions.length)] : "";

    responses.push({
      id: `resp_${i + 1}`,
      submitted_at: new Date(Date.now() - Math.floor(Math.random() * 1000 * 60 * 60 * 24 * 30)).toISOString(),
      q1, q2, q3, q4, q5, q6, q7
    });
  }
  return responses;
}

const STORAGE_KEY = 'survey_responses';

export function getSampleData(): SurveyResponse[] {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);
    if (storedData) {
      return JSON.parse(storedData);
    } else {
      const sampleData = generateSampleResponses(200);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
      return sampleData;
    }
  } catch (error) {
    console.error("Failed to read from localStorage, generating fresh data.", error);
    return generateSampleResponses(200);
  }
}

export function addResponse(newResponse: Omit<SurveyResponse, 'id' | 'submitted_at'>): SurveyResponse[] {
  const currentResponses = getSampleData();
  const fullResponse: SurveyResponse = {
    ...newResponse,
    id: `resp_${currentResponses.length + 1}`,
    submitted_at: new Date().toISOString(),
  };
  const updatedResponses = [...currentResponses, fullResponse];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedResponses));
  return updatedResponses;
}

export function resetToSampleData(): SurveyResponse[] {
    const sampleData = generateSampleResponses(200);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
    return sampleData;
}
