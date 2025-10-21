
import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import type { SurveyResponse } from '../types';
import DataTable from './DataTable';
import Insights from './Insights';
import { exportToCSV, exportToJSON, exportToPDF } from '../services/exportService';
import { resetToSampleData } from '../data/sampleData';

interface DashboardProps {
    responses: SurveyResponse[];
    setResponses: React.Dispatch<React.SetStateAction<SurveyResponse[]>>;
}

const COLORS = ['#0ea5e9', '#64748b', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC<DashboardProps> = ({ responses, setResponses }) => {

    const analysis = useMemo(() => {
        const q1Counts = new Map<string, number>();
        const q2Counts = new Map<string, number>();
        const q3Counts = new Map<string, number>();
        const q4Counts = new Map<string, number>();
        const q5Counts = new Map<string, number>();
        const q6Counts = new Map<string, number>();

        for (const res of responses) {
            res.q1.forEach(item => q1Counts.set(item, (q1Counts.get(item) || 0) + 1));
            q2Counts.set(res.q2, (q2Counts.get(res.q2) || 0) + 1);
            q3Counts.set(res.q3, (q3Counts.get(res.q3) || 0) + 1);
            q4Counts.set(res.q4, (q4Counts.get(res.q4) || 0) + 1);
            q5Counts.set(res.q5, (q5Counts.get(res.q5) || 0) + 1);
            res.q6.forEach(item => q6Counts.set(item, (q6Counts.get(item) || 0) + 1));
        }

        const mapToChartData = (map: Map<string, number>) => Array.from(map.entries()).map(([name, value]) => ({ name, value }));
        
        return {
            totalResponses: responses.length,
            q1Data: mapToChartData(q1Counts),
            q2Data: mapToChartData(q2Counts),
            q3Data: mapToChartData(q3Counts),
            q4Data: mapToChartData(q4Counts),
            q5Data: mapToChartData(q5Counts),
            q6Data: mapToChartData(q6Counts),
        };
    }, [responses]);

    const handleResetData = () => {
        if (window.confirm("Bạn có chắc muốn xóa tất cả dữ liệu hiện tại và tải lại 200 phản hồi mẫu không?")) {
            const newResponses = resetToSampleData();
            setResponses(newResponses);
        }
    };
    
    return (
        <div className="space-y-8" id="dashboard-content">
            <div className="flex flex-wrap justify-between items-center gap-4">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard Phân Tích</h1>
                 <div className="flex flex-wrap gap-2">
                    <button onClick={() => exportToCSV(responses, 'survey_responses')} className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md shadow-sm hover:bg-blue-600 transition">Xuất CSV</button>
                    <button onClick={() => exportToJSON(responses, 'survey_responses')} className="px-4 py-2 text-sm bg-green-500 text-white rounded-md shadow-sm hover:bg-green-600 transition">Tải JSON</button>
                    <button onClick={() => exportToPDF('dashboard-content', 'survey_report')} className="px-4 py-2 text-sm bg-red-500 text-white rounded-md shadow-sm hover:bg-red-600 transition">Xuất Báo cáo PDF</button>
                    <button onClick={handleResetData} className="px-4 py-2 text-sm bg-gray-500 text-white rounded-md shadow-sm hover:bg-gray-600 transition">Tải lại dữ liệu mẫu</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-surface p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-500">Tổng số phản hồi</h3>
                    <p className="text-5xl font-bold text-primary">{analysis.totalResponses}</p>
                </div>
                 <div className="bg-surface p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-500">Học sinh hứng thú</h3>
                    <p className="text-5xl font-bold text-green-500">{((analysis.q4Data.find(d => d.name === 'Hứng thú')?.value || 0) / analysis.totalResponses * 100).toFixed(0)}%</p>
                </div>
                 <div className="bg-surface p-6 rounded-xl shadow-md text-center">
                    <h3 className="text-lg font-semibold text-slate-500">Khó khăn với HH Không gian</h3>
                    <p className="text-5xl font-bold text-amber-500">{((analysis.q1Data.find(d => d.name === 'Hình học không gian')?.value || 0) / analysis.totalResponses * 100).toFixed(0)}%</p>
                </div>
            </div>

            <Insights responses={responses} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ChartCard title="Q1: Khó khăn trong học Toán">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={analysis.q1Data} layout="vertical" margin={{ top: 5, right: 20, left: 120, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" width={120} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#0ea5e9" name="Số lựa chọn" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                 <ChartCard title="Q6: Mong đợi từ AI & STEM">
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={analysis.q6Data} layout="vertical" margin={{ top: 5, right: 20, left: 120, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis type="category" dataKey="name" width={120} />
                            <Tooltip />
                            <Bar dataKey="value" fill="#10b981" name="Số lựa chọn" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Q2: Cách học chính">
                    <ResponsiveContainer width="100%" height={300}>
                         <PieChart>
                            <Pie data={analysis.q2Data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {analysis.q2Data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Q5: Mức độ dùng công cụ số/AI">
                    <ResponsiveContainer width="100%" height={300}>
                         <PieChart>
                            <Pie data={analysis.q5Data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {analysis.q5Data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            <div className="bg-surface p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-slate-800 mb-4">Dữ liệu chi tiết</h2>
                <DataTable data={responses} />
            </div>

        </div>
    );
};


const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-surface p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold text-slate-800 mb-4">{title}</h2>
        {children}
    </div>
);


export default Dashboard;
