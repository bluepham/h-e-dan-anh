
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { SurveyResponse } from '../types';

// Function to convert array of objects to CSV
export const exportToCSV = (data: SurveyResponse[], filename: string) => {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvRows = [headers.join(',')];

    for (const row of data) {
        const values = headers.map(header => {
            const escaped = ('' + row[header as keyof SurveyResponse]).replace(/"/g, '\\"');
            // If the value contains a comma, wrap it in double quotes
            if (typeof row[header as keyof SurveyResponse] === 'object' && row[header as keyof SurveyResponse] !== null) {
                return `"${(row[header as keyof SurveyResponse] as string[]).join('; ')}"`;
            }
            return `"${escaped}"`;
        });
        csvRows.push(values.join(','));
    }

    downloadBlob(csvRows.join('\n'), `${filename}.csv`, 'text/csv;charset=utf-8;');
};

// Function to export data to JSON
export const exportToJSON = (data: SurveyResponse[], filename: string) => {
    const jsonString = JSON.stringify(data, null, 2);
    downloadBlob(jsonString, `${filename}.json`, 'application/json');
};

// Function to trigger file download
const downloadBlob = (content: string, filename: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

// Function to export a div to PDF
export const exportToPDF = (elementId: string, filename: string) => {
    const input = document.getElementById(elementId);
    if (!input) {
        console.error(`Element with id "${elementId}" not found.`);
        return;
    }

    html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const width = pdfWidth;
        const height = width / ratio;

        let position = 0;
        let heightLeft = height;
        
        pdf.addImage(imgData, 'PNG', 0, position, width, height);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
            position = heightLeft - height;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, width, height);
            heightLeft -= pdfHeight;
        }

        pdf.save(`${filename}.pdf`);
    });
};
