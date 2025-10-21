
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 text-slate-600 text-sm mt-12 py-6 border-t border-slate-200">
      <div className="container mx-auto px-4 text-center">
        <p className="font-semibold text-base mb-3 text-slate-700">MathVoyager 8 – Hệ thống học Toán lớp 8 tích hợp AI và STEM</p>
        <div className="flex flex-col md:flex-row justify-center items-center md:space-x-8 space-y-2 md:space-y-0">
            <div>
                <p className="font-bold">Thiết kế</p>
                <p>Học sinh: Trần Lê Duy Phương & Phan Khôi Nguyên</p>
            </div>
            <div className="hidden md:block border-l border-slate-300 h-10"></div>
            <div>
                <p className="font-bold">GV hướng dẫn</p>
                <p>Đặng Thị Huệ</p>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
