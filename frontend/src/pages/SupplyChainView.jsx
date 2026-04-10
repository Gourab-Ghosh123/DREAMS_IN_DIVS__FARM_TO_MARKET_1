import React from 'react';
import { useCrop } from '../context/CropContext';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

const SupplyChainView = () => {
  const { crops } = useCrop();
  const stages = ['cultivation', 'harvesting', 'transport', 'warehouse', 'selling'];
  const stageNames = {
    cultivation: { icon: '🌱', name: 'Cultivation', color: '#4CAF50' },
    harvesting: { icon: '✂️', name: 'Harvesting', color: '#FF9800' },
    transport: { icon: '🚚', name: 'Transport', color: '#2196F3' },
    warehouse: { icon: '🏭', name: 'Warehouse', color: '#9C27B0' },
    selling: { icon: '💰', name: 'Selling', color: '#E91E63' }
  };

  useGSAP(() => {
    gsap.fromTo('.stage-card',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, stagger: 0.2, ease: 'back.out(1.2)' }
    );
  }, []);

  const getCropsByStage = (stage) => {
    return crops.filter(crop => crop.currentStage === stage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 pt-32 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-2 font-[font2]">Supply Chain Visualization</h1>
          <p className="text-gray-600">End-to-end crop journey tracking from farm to market</p>
        </div>

        <div className="flex flex-wrap justify-center items-stretch gap-0 mb-12 overflow-x-auto">
          {stages.map((stage, index) => (
            <React.Fragment key={stage}>
              <div className="stage-card bg-white rounded-xl shadow-lg min-w-[200px] m-2 overflow-hidden">
                <div className="p-4 text-center" style={{ borderTop: `4px solid ${stageNames[stage].color}` }}>
                  <div className="text-4xl mb-2">{stageNames[stage].icon}</div>
                  <h3 className="font-bold text-lg">{stageNames[stage].name}</h3>
                  <div className="text-2xl font-bold mt-2" style={{ color: stageNames[stage].color }}>
                    {getCropsByStage(stage).length}
                  </div>
                  <div className="text-xs text-gray-500">active crops</div>
                </div>
                <div className="bg-gray-50 p-3 max-h-64 overflow-y-auto">
                  {getCropsByStage(stage).map(crop => (
                    <Link
                      key={crop.id}
                      to={`/crop-details/${crop.id}`}
                      className="block bg-white rounded-lg p-2 mb-2 hover:shadow-md transition-all hover:translate-x-1"
                    >
                      <div className="font-semibold text-sm">{crop.name}</div>
                      <div className="text-xs text-gray-500">{crop.farm}</div>
                      <div className="text-xs text-green-600">{crop.quantity} kg</div>
                    </Link>
                  ))}
                  {getCropsByStage(stage).length === 0 && (
                    <div className="text-center text-gray-400 text-sm py-4">No crops at this stage</div>
                  )}
                </div>
              </div>
              {index < stages.length - 1 && (
                <div className="flex items-center text-green-500 text-2xl px-2">
                  →
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-green-700">{crops.length}</div>
            <div className="text-gray-600">Total Active Crops</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl font-bold text-green-700">94%</div>
            <div className="text-gray-600">Supply Chain Efficiency</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">⏱️</div>
            <div className="text-2xl font-bold text-green-700">2.4 days</div>
            <div className="text-gray-600">Avg. Transit Time</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplyChainView;