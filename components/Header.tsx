
import React from 'react';

interface HeaderProps {
    onGoHome: () => void;
    onViewDashboard: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, onViewDashboard }) => {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div onClick={onGoHome} className="flex items-center space-x-2 cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M9 11h.01M12 11h.01M15 11h.01M12 4a8 8 0 100 16 8 8 0 000-16z" />
            </svg>
            <h1 className="text-xl font-bold text-slate-800">Khảo sát Toán lớp 8</h1>
        </div>
        <div className="space-x-4">
          <button onClick={onGoHome} className="text-slate-600 hover:text-primary transition">Trang chủ</button>
          <button onClick={onViewDashboard} className="text-slate-600 hover:text-primary transition">Dashboard</button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
