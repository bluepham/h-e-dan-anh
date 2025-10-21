
import React, { useState, useCallback } from 'react';
import type { SurveyResponse } from '../types';
import { generateInsights } from '../services/geminiService';

interface InsightsProps {
  responses: SurveyResponse[];
}

const Insights: React.FC<InsightsProps> = ({ responses }) => {
  const [insights, setInsights] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateInsights = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setInsights('');
    try {
      const result = await generateInsights(responses);
      setInsights(result);
    } catch (err) {
      setError('Không thể tạo phân tích. Vui lòng thử lại. Lỗi: ' + (err as Error).message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [responses]);
  
  const formatInsights = (text: string) => {
      return text
        .split('\n')
        .map((line, index) => {
            if (line.startsWith('* **') || line.startsWith('**')) { // Main headings
                return <h3 key={index} className="text-xl font-bold text-slate-800 mt-4 mb-2">{line.replace(/\*|\*/g, '')}</h3>;
            }
            if (line.startsWith('*')) { // List items
                return <li key={index} className="ml-5 list-disc">{line.substring(1).trim()}</li>;
            }
            if (line.trim() === '') {
                return <br key={index} />;
            }
            return <p key={index} className="mb-2">{line}</p>;
        });
  };

  return (
    <div className="bg-sky-50 p-6 rounded-xl shadow-md border border-sky-200">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Phân tích & Gợi ý tự động</h2>
            <p className="text-slate-500 mb-4">Nhấn nút để AI phân tích dữ liệu và đưa ra các phát hiện chính.</p>
        </div>
        <button
            onClick={handleGenerateInsights}
            disabled={isLoading}
            className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg shadow-md hover:bg-sky-600 disabled:bg-slate-400 disabled:cursor-not-allowed transition"
        >
            {isLoading ? 'Đang phân tích...' : 'Tạo phân tích'}
        </button>
      </div>
      
      {isLoading && (
          <div className="flex items-center justify-center h-40">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
          </div>
      )}
      
      {error && <div className="mt-4 p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg">{error}</div>}

      {insights && (
          <div className="mt-4 prose prose-slate max-w-none prose-li:my-1 prose-h3:mt-6 prose-h3:mb-2">
            {formatInsights(insights)}
          </div>
      )}
    </div>
  );
};

export default Insights;
