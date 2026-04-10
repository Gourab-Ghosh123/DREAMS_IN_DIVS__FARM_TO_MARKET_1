import React, { useState, useRef } from 'react';
import { useCrop } from '../context/CropContext';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

const CropDashboard = () => {
  const { crops, loading, addCrop } = useCrop();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCrop, setNewCrop] = useState({ name: '', farm: '', quantity: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const statsRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo('.stat-card',
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: 'back.out(1.2)' }
    );
  }, []);

  const handleAddCrop = (e) => {
    e.preventDefault();
    if (newCrop.name && newCrop.farm && newCrop.quantity) {
      addCrop({
        id: Date.now().toString(),
        name: newCrop.name,
        farm: newCrop.farm,
        quantity: parseInt(newCrop.quantity),
        origin: newCrop.farm,
        currentStage: 'cultivation',
        stages: [
          { stage: 'cultivation', date: new Date().toISOString(), status: 'completed', location: newCrop.farm },
          { stage: 'harvesting', date: null, status: 'pending', location: null },
          { stage: 'transport', date: null, status: 'pending', location: null },
          { stage: 'warehouse', date: null, status: 'pending', location: null },
          { stage: 'selling', date: null, status: 'pending', location: null }
        ],
        quality: 'A',
        timestamp: new Date().toISOString(),
        qrCode: `QR${Date.now()}`
      });
      setNewCrop({ name: '', farm: '', quantity: '' });
      setShowAddForm(false);
    }
  };

  const filteredCrops = crops.filter(crop => 
    crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.farm.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStageColor = (stage) => {
    const colors = {
      cultivation: '#4CAF50',
      harvesting: '#FF9800',
      transport: '#2196F3',
      warehouse: '#9C27B0',
      selling: '#E91E63'
    };
    return colors[stage] || '#ccc';
  };

  if (loading) return <div className="flex justify-center items-center h-screen">Loading crops...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 pt-32 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-green-800 font-[font2]">Crop Dashboard</h1>
            <p className="text-gray-600 mt-2">Track and manage your agricultural produce</p>
          </div>
          <button 
            className="bg-gradient-to-r from-green-500 to-green-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            + Register New Crop
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleAddCrop} className="bg-white rounded-2xl p-6 mb-8 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Crop Name"
                value={newCrop.name}
                onChange={(e) => setNewCrop({ ...newCrop, name: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500"
                required
              />
              <input
                type="text"
                placeholder="Farm Name"
                value={newCrop.farm}
                onChange={(e) => setNewCrop({ ...newCrop, farm: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500"
                required
              />
              <input
                type="number"
                placeholder="Quantity (kg)"
                value={newCrop.quantity}
                onChange={(e) => setNewCrop({ ...newCrop, quantity: e.target.value })}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-green-500"
                required
              />
            </div>
            <div className="mt-4 flex justify-end gap-3">
              <button type="button" onClick={() => setShowAddForm(false)} className="px-6 py-2 bg-gray-300 rounded-xl">Cancel</button>
              <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">Register Crop</button>
            </div>
          </form>
        )}

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by crop name or farm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:border-green-500 shadow-sm"
          />
        </div>

        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="stat-card bg-white rounded-xl p-4 shadow-md">
            <div className="text-3xl mb-2">🌾</div>
            <div className="text-2xl font-bold text-green-700">{crops.length}</div>
            <div className="text-gray-600 text-sm">Total Crops</div>
          </div>
          <div className="stat-card bg-white rounded-xl p-4 shadow-md">
            <div className="text-3xl mb-2">🚚</div>
            <div className="text-2xl font-bold text-green-700">{crops.filter(c => c.currentStage === 'transport').length}</div>
            <div className="text-gray-600 text-sm">In Transit</div>
          </div>
          <div className="stat-card bg-white rounded-xl p-4 shadow-md">
            <div className="text-3xl mb-2">🏭</div>
            <div className="text-2xl font-bold text-green-700">{crops.filter(c => c.currentStage === 'warehouse').length}</div>
            <div className="text-gray-600 text-sm">In Warehouse</div>
          </div>
          <div className="stat-card bg-white rounded-xl p-4 shadow-md">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-2xl font-bold text-green-700">{crops.filter(c => c.currentStage === 'selling').length}</div>
            <div className="text-gray-600 text-sm">Sold</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCrops.map((crop) => (
            <Link 
              key={crop.id} 
              to={`/crop-details/${crop.id}`}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-3xl mb-2">🌽</div>
                    <h3 className="text-xl font-bold text-gray-800 font-[font2]">{crop.name}</h3>
                    <p className="text-gray-600 text-sm">{crop.farm}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-white text-xs font-semibold" style={{ backgroundColor: getStageColor(crop.currentStage) }}>
                    {crop.currentStage}
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <p className="text-gray-700"><span className="font-semibold">Quantity:</span> {crop.quantity} kg</p>
                  <p className="text-gray-700"><span className="font-semibold">Quality:</span> Grade {crop.quality}</p>
                  <p className="text-gray-700"><span className="font-semibold">QR:</span> {crop.qrCode}</p>
                </div>
                <div className="mt-4">
                  <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(crop.stages.filter(s => s.status === 'completed').length / 5) * 100}%`,
                        background: 'linear-gradient(90deg, #4CAF50, #8BC34A)'
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {crop.stages.filter(s => s.status === 'completed').length}/5 stages complete
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CropDashboard;