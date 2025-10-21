
import type { Question } from '../types';

export const surveyQuestions: Question[] = [
  {
    id: 'q1',
    type: 'multi-select',
    text: 'Bạn gặp khó khăn ở những phần nào trong môn Toán?',
    tooltip: 'Chọn tất cả các phần bạn cảm thấy khó.',
    options: ["Hình học phẳng", "Hình học không gian", "Đại số (phương trình, bất phương trình)", "Thống kê – Xác suất"],
  },
  {
    id: 'q2',
    type: 'single-choice',
    text: 'Cách học chính của bạn là gì?',
    options: ["Nghe giảng & làm theo SGK", "Học nhóm", "Tự học qua video", "Luyện tập qua ứng dụng/AI", "Khác"],
  },
  {
    id: 'q3',
    type: 'single-choice',
    text: 'Mức độ hứng thú của bạn với môn Toán?',
    options: ["Rất hứng thú", "Khá hứng thú", "Ít hứng thú/Không hứng thú"],
  },
  {
    id: 'q4',
    type: 'single-choice',
    text: 'Thái độ của bạn với các bài toán có tính ứng dụng thực tế?',
    options: ["Hứng thú", "Trung lập", "Không hứng thú"],
  },
  {
    id: 'q5',
    type: 'single-choice',
    text: 'Bạn có thường xuyên sử dụng công cụ số/AI để học Toán không?',
    options: ["Thường xuyên", "Thỉnh thoảng", "Ít khi/Chưa bao giờ"],
  },
  {
    id: 'q6',
    type: 'multi-select',
    text: 'Bạn mong đợi gì từ việc ứng dụng AI và STEM vào học Toán?',
    tooltip: 'Chọn những điều bạn mong muốn nhất.',
    options: ["Học sinh động — có tương tác", "Hỗ trợ cá nhân hóa", "Kết nối Toán với các môn STEM", "Tự động tạo bài tập/đáp án", "Khác"],
  },
  {
    id: 'q7',
    type: 'textbox',
    text: 'Bạn có gợi ý hay mong muốn nào khác không? (không bắt buộc)',
  },
];
