import React, { createContext, useState, useContext, useEffect } from 'react';
import { cropAPI, historyAPI } from '../services/api';

const CropContext = createContext();

const backendStageMap = {
  cultivation: 'HARVESTED',
  harvesting: 'COLLECTION_CENTER',
  transport: 'IN_TRANSIT',
  warehouse: 'WAREHOUSE',
  selling: 'RETAILER',
  completed: 'COMPLETED'
};

const backendToFrontendStageMap = {
  HARVESTED: 'cultivation',
  COLLECTION_CENTER: 'harvesting',
  IN_TRANSIT: 'transport',
  WAREHOUSE: 'warehouse',
  RETAILER: 'selling',
  COMPLETED: 'selling'
};

const getDemoCrops = () => ([
  {
    id: 'demo-1',
    name: 'Organic Rice Batch',
    farm: 'Green Valley Farm (Village 1)',
    quantity: 1200,
    origin: 'Village 1',
    currentStage: 'transport',
    stages: [
      { stage: 'cultivation', date: new Date().toISOString(), status: 'completed', location: 'Village 1' },
      { stage: 'harvesting', date: new Date().toISOString(), status: 'completed', location: 'Village 1' },
      { stage: 'transport', date: null, status: 'pending', location: 'Transit' },
      { stage: 'warehouse', date: null, status: 'pending', location: 'Warehouse' },
      { stage: 'selling', date: null, status: 'pending', location: 'Market' }
    ],
    quality: 'A',
    timestamp: new Date().toISOString(),
    qrCode: 'QR001',
    batch_id: 'QR001'
  },
  {
    id: 'demo-2',
    name: 'Premium Wheat Batch',
    farm: 'Sunrise Farm (Village 2)',
    quantity: 900,
    origin: 'Village 2',
    currentStage: 'warehouse',
    stages: [
      { stage: 'cultivation', date: new Date().toISOString(), status: 'completed', location: 'Village 2' },
      { stage: 'harvesting', date: new Date().toISOString(), status: 'completed', location: 'Village 2' },
      { stage: 'transport', date: new Date().toISOString(), status: 'completed', location: 'Transit' },
      { stage: 'warehouse', date: null, status: 'pending', location: 'Warehouse' },
      { stage: 'selling', date: null, status: 'pending', location: 'Market' }
    ],
    quality: 'A+',
    timestamp: new Date().toISOString(),
    qrCode: 'QR002',
    batch_id: 'QR002'
  },
  {
    id: 'demo-3',
    name: 'Fresh Corn Batch',
    farm: 'Harvest Hills (Village 3)',
    quantity: 1500,
    origin: 'Village 3',
    currentStage: 'cultivation',
    stages: [
      { stage: 'cultivation', date: new Date().toISOString(), status: 'completed', location: 'Village 3' },
      { stage: 'harvesting', date: null, status: 'pending', location: 'Village 3' },
      { stage: 'transport', date: null, status: 'pending', location: 'Transit' },
      { stage: 'warehouse', date: null, status: 'pending', location: 'Warehouse' },
      { stage: 'selling', date: null, status: 'pending', location: 'Market' }
    ],
    quality: 'B+',
    timestamp: new Date().toISOString(),
    qrCode: 'QR003',
    batch_id: 'QR003'
  }
]);

export const CropProvider = ({ children }) => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scanHistory, setScanHistory] = useState([]);
  const [useDemoCrops, setUseDemoCrops] = useState(false);

  useEffect(() => {
    loadCrops();
  }, []);

  const loadCrops = async () => {
    try {
      setLoading(true);
      const data = await cropAPI.list();
      // Transform backend data to frontend format
      const transformedCrops = Array.isArray(data) ? data.map(crop => ({
        id: crop.id,
        name: `${crop.crop_type} Batch`,
        farm: crop.farmer ? `${crop.farmer.name} (${crop.farmer.village})` : 'Unknown Farm',
        quantity: parseFloat(crop.quantity_kg),
        origin: crop.farmer ? crop.farmer.village : 'Unknown',
        currentStage: backendToFrontendStageMap[crop.current_status] || crop.current_status.toLowerCase(),
        stages: crop.history ? crop.history.map(h => ({
          stage: backendToFrontendStageMap[h.stage] || h.stage.toLowerCase(),
          date: h.timestamp,
          status: 'completed',
          location: h.location || 'Unknown'
        })) : [],
        quality: crop.quality_grade || 'N/A',
        timestamp: crop.created_at,
        qrCode: crop.batch_id,
        batch_id: crop.batch_id
      })) : [];

      if (transformedCrops.length > 0) {
        setCrops(transformedCrops);
        setUseDemoCrops(false);
      } else {
        setCrops(getDemoCrops());
        setUseDemoCrops(true);
      }
    } catch (error) {
      console.error('Failed to load crops:', error);
      setCrops(getDemoCrops());
      setUseDemoCrops(true);
    } finally {
      setLoading(false);
    }
  };

  const addCrop = async (cropData) => {
    try {
      const newCrop = await cropAPI.create(cropData);
      await loadCrops(); // Reload to get updated data
    } catch (error) {
      console.error('Failed to add crop:', error);
    }
  };

  const updateCropStage = async (cropId, newStage, location, updatedStages, notes) => {
    const backendStatus = backendStageMap[newStage] || newStage.toUpperCase();
    const isDemoCrop = useDemoCrops || String(cropId).startsWith('demo-');

    if (isDemoCrop) {
      if (updatedStages) {
        setCrops(prevCrops => prevCrops.map(crop => (
          crop.id === cropId ? { ...crop, currentStage: newStage, stages: updatedStages } : crop
        )));
      }
      return;
    }

    try {
      // Update crop status
      await cropAPI.update(cropId, { current_status: backendStatus });
      
      // Add history entry
      await historyAPI.create({
        batch: cropId,
        stage: backendStatus,
        updated_by: 'User', // TODO: Get from auth
        updated_by_role: 'USER',
        location: location || '',
        notes: notes || ''
      });
    } catch (error) {
      console.error('Failed to update crop stage:', error);
    }

    if (updatedStages) {
      setCrops(prevCrops => prevCrops.map(crop => (
        crop.id === cropId ? { ...crop, currentStage: newStage, stages: updatedStages } : crop
      )));
    }

    try {
      await loadCrops(); // Reload to get updated data
    } catch (error) {
      console.error('Failed to reload crops after update:', error);
    }
  };

  const getCropByQR = (qrCode) => {
    return crops.find(crop => crop.batch_id === qrCode);
  };

  const addScanRecord = (qrCode) => {
    setScanHistory(prev => [...prev, { qrCode, timestamp: new Date().toISOString() }]);
  };

  return (
    <CropContext.Provider value={{ 
      crops, 
      loading, 
      addCrop, 
      updateCropStage,
      getCropByQR,
      scanHistory,
      addScanRecord
    }}>
      {children}
    </CropContext.Provider>
  );
};

export const useCrop = () => useContext(CropContext);