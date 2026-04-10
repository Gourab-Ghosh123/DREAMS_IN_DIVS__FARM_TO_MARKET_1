import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCrop } from '../context/CropContext';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const QRScanner = () => {
  const [qrCode, setQrCode] = useState('');
  const { getCropByQR, addScanRecord, loading } = useCrop();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(containerRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.2)' }
    );
  }, []);

  const handleScan = (e) => {
    e.preventDefault();
    const crop = getCropByQR(qrCode.toUpperCase());
    if (crop) {
      addScanRecord(qrCode);
      navigate(`/crop-details/${crop.id}`);
    } else {
      alert('Invalid QR Code. Crop not found. Try: QR001, QR002, or QR003');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 pt-32 px-6 pb-12 flex items-center justify-center">
      <div ref={containerRef} className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="text-6xl mb-4">📱</div>
          <h1 className="text-3xl font-bold text-green-800 font-[font2]">Scan QR Code</h1>
          <p className="text-gray-600 mt-2">Enter the QR code to track your product</p>
        </div>
        
        <form onSubmit={handleScan}>
          <input
            type="text"
            placeholder="Enter QR Code (e.g., QR001)"
            value={qrCode}
            onChange={(e) => setQrCode(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:border-green-500 text-center text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading products…' : 'Track Product →'}
          </button>
        </form>
        
        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>Demo QR Codes: QR001, QR002, QR003</p>
          <div className="flex justify-center gap-4 mt-3">
            <span className="px-2 py-1 bg-gray-100 rounded">QR001 - Organic Rice</span>
            <span className="px-2 py-1 bg-gray-100 rounded">QR002 - Premium Wheat</span>
            <span className="px-2 py-1 bg-gray-100 rounded">QR003 - Fresh Corn</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRScanner;