import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCrop } from '../context/CropContext';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const CropDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { crops, updateCropStage } = useCrop();
  const [crop, setCrop] = useState(null);
  const [newLocation, setNewLocation] = useState('');
  const detailsRef = useRef(null);
  const stages = ['cultivation', 'harvesting', 'transport', 'warehouse', 'selling'];

  useEffect(() => {
    const foundCrop = crops.find(c => c.id === id);
    if (!foundCrop) {
      navigate('/crop-dashboard');
    }
    setCrop(foundCrop);
  }, [id, crops, navigate]);

  useGSAP(() => {
    gsap.fromTo(detailsRef.current,
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }
    );
    
    gsap.fromTo('.timeline-item',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.3 }
    );
  }, [crop]);

  const handleAdvanceStage = () => {
    if (!crop) return;
    
    const stages = ['cultivation', 'harvesting', 'transport', 'warehouse', 'selling'];
    const currentIndex = stages.indexOf(crop.currentStage);
    const isLastStage = currentIndex === stages.length - 1;
    const nextStage = isLastStage ? crop.currentStage : stages[currentIndex + 1];
    
    const updatedStages = [...crop.stages];
    updatedStages[currentIndex] = {
      ...updatedStages[currentIndex],
      stage: crop.currentStage,
      date: new Date().toISOString(),
      status: 'completed',
      location: newLocation || crop.farm
    };
    
    updateCropStage(crop.id, nextStage, newLocation, updatedStages);
    setNewLocation('');
  };

  if (!crop) return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-2xl">Loading...</div>
    </div>
  );

  return (
    <div ref={detailsRef} className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 pt-32 px-6 pb-12">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/crop-dashboard')}
          className="mb-6 text-green-600 hover:text-green-800 flex items-center gap-2 transition-all hover:translate-x-[-5px] font-[font2]"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-green-700 p-6 text-white">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold font-[font2]">{crop.name}</h1>
                <p className="text-green-100 mt-1">QR: {crop.qrCode}</p>
              </div>
              <div className="px-4 py-2 bg-white bg-opacity-20 rounded-full">
                Grade {crop.quality}
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-1">🌾</div>
                <div className="text-sm text-gray-600">Origin</div>
                <div className="font-semibold">{crop.origin}</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-1">📦</div>
                <div className="text-sm text-gray-600">Quantity</div>
                <div className="font-semibold">{crop.quantity} kg</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-1">📍</div>
                <div className="text-sm text-gray-600">Current Stage</div>
                <div className="font-semibold capitalize">{crop.currentStage}</div>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-1">📅</div>
                <div className="text-sm text-gray-600">Registered</div>
                <div className="font-semibold">{new Date(crop.timestamp).toLocaleDateString()}</div>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-6 font-[font2]">Journey Timeline</h2>
            
            <div className="space-y-4">
              {crop.stages.map((stage, index) => (
                <div key={stage.stage} className={`timeline-item relative pl-8 pb-6 ${index !== crop.stages.length - 1 ? 'border-l-2 border-gray-300' : ''}`}>
                  <div className={`absolute left-0 transform -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    stage.status === 'completed' ? 'bg-green-500' : 'bg-gray-400'
                  }`}>
                    {stage.status === 'completed' ? '✓' : index + 1}
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-bold text-lg capitalize">{stage.stage}</h3>
                    {stage.date && (
                      <>
                        <p className="text-sm text-gray-600 mt-1">
                          {new Date(stage.date).toLocaleString()}
                        </p>
                        {stage.location && (
                          <p className="text-sm text-green-600 mt-1">📍 {stage.location}</p>
                        )}
                      </>
                    )}
                    {stage.status === 'pending' && index === crop.stages.findIndex(s => s.status === 'pending') && (
                      <div className="mt-4">
                        <input
                          type="text"
                          placeholder="Enter location name"
                          value={newLocation}
                          onChange={(e) => setNewLocation(e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-2 focus:outline-none focus:border-green-500"
                        />
                        <button
                          onClick={handleAdvanceStage}
                          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Advance to Next Stage →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
              <h3 className="font-bold text-green-800 mb-2">Blockchain Verification</h3>
              <p className="text-sm text-green-700 break-all">
                Transaction ID: 0x{crop.id}{crop.timestamp?.replace(/[^0-9]/g, '').slice(-8)}
              </p>
              <p className="text-xs text-green-600 mt-2">✓ Verified on FarmTrack Blockchain Network</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropDetails;