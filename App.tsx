
import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import SurveyForm from './components/SurveyForm';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';
import { getSampleData, addResponse } from './data/sampleData';
import type { SurveyResponse } from './types';

type View = 'home' | 'survey' | 'dashboard' | 'thankyou';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [responses, setResponses] = useState<SurveyResponse[]>([]);

  useEffect(() => {
    // Load initial data on mount
    setResponses(getSampleData());
  }, []);

  const handleStartSurvey = () => setView('survey');
  const handleViewDashboard = () => setView('dashboard');
  const handleGoHome = () => setView('home');

  const handleSurveySubmit = (newResponse: Omit<SurveyResponse, 'id' | 'submitted_at'>) => {
    const updatedResponses = addResponse(newResponse);
    setResponses(updatedResponses);
    setView('thankyou');
  };

  const renderView = () => {
    switch (view) {
      case 'survey':
        return <SurveyForm onSubmit={handleSurveySubmit} />;
      case 'dashboard':
        return <Dashboard responses={responses} setResponses={setResponses}/>;
      case 'thankyou':
          return (
            <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] text-center p-8">
                <h1 className="text-4xl font-bold text-primary mb-4">Cảm ơn bạn đã tham gia!</h1>
                <p className="text-lg text-slate-600 mb-8">Câu trả lời của bạn đã được ghi nhận ẩn danh.</p>
                <div className="flex space-x-4">
                    <button onClick={handleViewDashboard} className="px-6 py-3 bg-primary text-white rounded-lg shadow-md hover:bg-sky-600 transition">Xem kết quả tổng hợp</button>
                    <button onClick={handleGoHome} className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg shadow-md hover:bg-slate-300 transition">Trở về trang chủ</button>
                </div>
            </div>
          );
      case 'home':
      default:
        return <HomePage onStartSurvey={handleStartSurvey} onViewDashboard={handleViewDashboard} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header onGoHome={handleGoHome} onViewDashboard={handleViewDashboard} />
      <main className="container mx-auto px-4 py-8 flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
