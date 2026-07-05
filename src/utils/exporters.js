import jsPDF from 'jspdf';

export function exportCSV(filename, rows) {
  const headers = Object.keys(rows[0] || { title: '', amount: '', category: '', date: '' });
  const csv = [
    headers.join(','),
    ...rows.map((row) => headers.map((header) => `"${String(row[header] ?? '').replaceAll('"', '""')}"`).join(','))
  ].join('\n');
  downloadBlob(filename, csv, 'text/csv;charset=utf-8;');
}

export function exportPDF(filename, title, rows) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 18);
  doc.setFontSize(10);
  rows.slice(0, 45).forEach((row, index) => {
    doc.text(`${row.date || ''}  ${row.title || row.type || ''}  ${row.category || ''}  ${row.amount || ''}`, 14, 30 + index * 6);
  });
  doc.save(filename);
}

function downloadBlob(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
