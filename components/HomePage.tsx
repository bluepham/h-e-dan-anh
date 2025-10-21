
import React from 'react';

interface HomePageProps {
  onStartSurvey: () => void;
  onViewDashboard: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ onStartSurvey, onViewDashboard }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 md:py-24">
      <div className="bg-surface p-10 rounded-2xl shadow-xl max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">Khảo sát về việc học môn Toán lớp 8</h1>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Chào mừng bạn đến với khảo sát ẩn danh năm 2025. Mục tiêu là để hiểu rõ hơn những khó khăn và mong muốn của học sinh, từ đó cải thiện phương pháp giảng dạy.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={onStartSurvey} 
            className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-lg shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105"
          >
            Bắt đầu khảo sát
          </button>
          <button 
            onClick={onViewDashboard} 
            className="w-full sm:w-auto px-8 py-4 bg-slate-200 text-slate-700 font-bold rounded-lg shadow-lg hover:bg-slate-300 transition-transform transform hover:scale-105"
          >
            Xem Dashboard mẫu
          </button>
        </div>
        <p className="text-sm text-slate-500 mt-8">
          Mọi thông tin bạn cung cấp đều được bảo mật và hoàn toàn ẩn danh.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
