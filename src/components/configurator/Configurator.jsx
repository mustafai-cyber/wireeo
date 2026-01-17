import { useState, useRef } from 'react';
import useStore from '../../store/useStore';
import ConfiguratorCanvas from './ConfiguratorCanvas';
import Toolbar from './Toolbar';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Configurator = () => {
  const { configurator, addElement, updateElement, deleteElement, selectElement, clearSelection } = useStore();
  const canvasRef = useRef();

  const handleSavePDF = async () => {
    if (!canvasRef.current) return;

    try {
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');

      // Add title
      pdf.setFontSize(20);
      pdf.text(configurator.product?.name || 'Product Design', 20, 30);

      // Add range
      pdf.setFontSize(14);
      pdf.text(`Range: ${configurator.product?.rangeId || 'N/A'}`, 20, 45);

      // Add image
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 20, 60, imgWidth, imgHeight);

      // Add details
      pdf.setFontSize(12);
      pdf.text(`Configuration ID: ${configurator.configuration?.id || 'N/A'}`, 20, 60 + imgHeight + 20);
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, 20, 60 + imgHeight + 35);
      pdf.text(`Elements: ${configurator.elements.length}`, 20, 60 + imgHeight + 50);

      pdf.save(`${configurator.product?.name || 'design'}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Canvas Section */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {configurator.product?.name} - Design Editor
          </h2>
          <p className="text-sm text-gray-600">
            Drag, resize, and rotate elements on the canvas
          </p>
        </div>
        <div className="flex-1 p-4" ref={canvasRef}>
          <ConfiguratorCanvas />
        </div>
        <div className="bg-white p-4 border-t flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Elements: {configurator.elements.length} | Selected: {configurator.selectedElementId || 'None'}
          </div>
          <button
            onClick={handleSavePDF}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save as PDF
          </button>
        </div>
      </div>

      {/* Toolbar Section */}
      <div className="w-80 bg-white border-l shadow-lg">
        <Toolbar />
      </div>
    </div>
  );
};

export default Configurator;