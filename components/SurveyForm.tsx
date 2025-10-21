
import React, { useState } from 'react';
import { surveyQuestions } from '../data/questions';
import type { SurveyResponse, Question } from '../types';

interface SurveyFormProps {
  onSubmit: (response: Omit<SurveyResponse, 'id' | 'submitted_at'>) => void;
}

const initialAnswers = {
    q1: [],
    q2: '',
    q3: '',
    q4: '',
    q5: '',
    q6: [],
    q7: '',
};

const Tooltip: React.FC<{ text: string }> = ({ text }) => (
    <div className="relative flex items-center group">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400 ml-2 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div className="absolute bottom-full mb-2 w-48 bg-slate-800 text-white text-xs rounded py-1 px-2 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {text}
        </div>
    </div>
);


const SurveyForm: React.FC<SurveyFormProps> = ({ onSubmit }) => {
  const [answers, setAnswers] = useState<Omit<SurveyResponse, 'id' | 'submitted_at'>>(initialAnswers);

  const handleChange = (questionId: keyof typeof answers, value: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(answers);
  };
  
  const renderQuestion = (q: Question) => {
    switch (q.type) {
        case 'multi-select':
            return (
                <div className="space-y-3">
                    {(q.options || []).map(option => (
                        <label key={option} className="flex items-center p-3 border rounded-lg hover:bg-sky-50 cursor-pointer">
                            <input
                                type="checkbox"
                                className="h-5 w-5 text-primary focus:ring-primary border-slate-300 rounded"
                                value={option}
                                checked={(answers[q.id] as string[]).includes(option)}
                                onChange={e => {
                                    const currentSelection = answers[q.id] as string[];
                                    const newSelection = e.target.checked
                                        ? [...currentSelection, option]
                                        : currentSelection.filter(item => item !== option);
                                    handleChange(q.id, newSelection);
                                }}
                            />
                            <span className="ml-3 text-slate-700">{option}</span>
                        </label>
                    ))}
                </div>
            );
        case 'single-choice':
            return (
                 <div className="space-y-3">
                    {(q.options || []).map(option => (
                        <label key={option} className="flex items-center p-3 border rounded-lg hover:bg-sky-50 cursor-pointer">
                             <input
                                type="radio"
                                name={q.id}
                                value={option}
                                checked={answers[q.id] === option}
                                onChange={e => handleChange(q.id, e.target.value)}
                                className="h-5 w-5 text-primary focus:ring-primary border-slate-300"
                            />
                             <span className="ml-3 text-slate-700">{option}</span>
                        </label>
                    ))}
                </div>
            );
        case 'textbox':
            return (
                <textarea
                    rows={4}
                    value={answers[q.id] as string}
                    onChange={e => handleChange(q.id, e.target.value)}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition"
                    placeholder="Nhập câu trả lời của bạn..."
                />
            );
        default: return null;
    }
  }

  return (
    <div className="max-w-2xl mx-auto bg-surface p-8 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">Phiếu khảo sát</h2>
      <p className="text-center text-slate-500 mb-8">Vui lòng trả lời tất cả các câu hỏi dưới đây.</p>
      <form onSubmit={handleSubmit} className="space-y-8">
        {surveyQuestions.map((q, index) => (
          <div key={q.id}>
            <label className="text-lg font-semibold text-slate-700 mb-3 flex items-center">
              Câu {index + 1}: {q.text}
              {q.tooltip && <Tooltip text={q.tooltip} />}
            </label>
            {renderQuestion(q)}
          </div>
        ))}
        <button type="submit" className="w-full bg-primary text-white py-3 px-6 rounded-lg font-bold text-lg hover:bg-sky-600 transition-all duration-300 shadow-md">
          Gửi câu trả lời
        </button>
      </form>
    </div>
  );
};

export default SurveyForm;
