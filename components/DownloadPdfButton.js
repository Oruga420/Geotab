'use client';

import { useState } from 'react';

export default function DownloadPdfButton() {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    try {
      const html2canvas = (await import('html2canvas')).default;
      const { jsPDF } = await import('jspdf');
      const resumePage = document.getElementById('resume-page');
      if (!resumePage) {
        throw new Error('Resume container not found');
      }

      const canvas = await html2canvas(resumePage, {
        scale: 1.25,
        useCORS: true,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.9);
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'px',
        format: [canvas.width * 0.55, canvas.height * 0.55],
        compress: true,
      });

      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'JPEG', 0, 0, width, height);
      pdf.save('alejandro-de-la-mora.pdf');
    } catch (error) {
      console.error('PDF download failed', error);
      alert('Could not create the PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      type="button"
      className="download-btn"
      onClick={handleDownload}
      aria-label="Download resume as PDF"
      disabled={isGenerating}
    >
      {isGenerating ? 'Preparing…' : 'Download PDF'}
    </button>
  );
}
