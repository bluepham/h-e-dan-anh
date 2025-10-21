
import React, { useState, useMemo } from 'react';
import type { SurveyResponse } from '../types';

interface DataTableProps {
  data: SurveyResponse[];
}

type SortKey = keyof SurveyResponse | null;
type SortOrder = 'asc' | 'desc';

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [filter, setFilter] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('submitted_at');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const filteredAndSortedData = useMemo(() => {
    let result = data.filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(filter.toLowerCase())
      )
    );

    if (sortKey) {
      result.sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, filter, sortKey, sortOrder]);
  
  const renderSortArrow = (key: SortKey) => {
      if (sortKey !== key) return null;
      return sortOrder === 'asc' ? ' ▲' : ' ▼';
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Tìm kiếm trong bảng..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full p-2 mb-4 border rounded-md"
      />
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border">
          <thead className="bg-slate-100">
            <tr>
              <th className="py-2 px-4 border-b text-left cursor-pointer" onClick={() => handleSort('id')}>ID{renderSortArrow('id')}</th>
              <th className="py-2 px-4 border-b text-left cursor-pointer" onClick={() => handleSort('submitted_at')}>Thời gian{renderSortArrow('submitted_at')}</th>
              <th className="py-2 px-4 border-b text-left">Q1: Khó khăn</th>
              <th className="py-2 px-4 border-b text-left">Q2: Cách học</th>
              <th className="py-2 px-4 border-b text-left">Q5: Dùng AI</th>
              <th className="py-2 px-4 border-b text-left">Q7: Góp ý</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedData.map(row => (
              <tr key={row.id} className="hover:bg-slate-50">
                <td className="py-2 px-4 border-b text-sm">{row.id}</td>
                <td className="py-2 px-4 border-b text-sm">{new Date(row.submitted_at).toLocaleString('vi-VN')}</td>
                <td className="py-2 px-4 border-b text-sm">{row.q1.join(', ')}</td>
                <td className="py-2 px-4 border-b text-sm">{row.q2}</td>
                <td className="py-2 px-4 border-b text-sm">{row.q5}</td>
                <td className="py-2 px-4 border-b text-sm max-w-xs truncate">{row.q7}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
