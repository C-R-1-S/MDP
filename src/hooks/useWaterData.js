import { useState, useEffect } from 'react';

export const useWaterData = () => {
  const [data, setData] = useState({
    tds: null,
    pressure: null,
    depth: null,
    temperature: null,
    purity: null,
    status: 'Waiting...',
    battery: 89,
    lastUpdated: null
  });

  useEffect(() => {
    // Initial fetch/sim
    const updateData = () => {
      setData(prev => {
        // Simulate fluctuations or fetch from API
        const baseTds = 120;
        const newTds = Math.max(0, Math.min(500, baseTds + (Math.random() - 0.5) * 20));
        const newPressure = Math.max(0, Math.min(100, 45 + (Math.random() - 0.5) * 5));
        const newTemp = Math.max(0, Math.min(100, 24 + (Math.random() - 0.5) * 2));
        const newDepth = Math.max(0, Math.min(100, 85 + (Math.random() - 0.5) * 5));

        let purityScore = 100;
        if (newTds > 150) purityScore -= (newTds - 150) * 0.2;
        if (newTds < 50) purityScore -= (50 - newTds) * 0.5;
        purityScore = Math.max(0, Math.min(100, purityScore));

        return {
          tds: Math.round(newTds),
          pressure: Number(newPressure.toFixed(1)),
          depth: Number(newDepth.toFixed(1)),
          temperature: Number(newTemp.toFixed(1)),
          purity: Math.round(purityScore),
          status: purityScore > 80 ? 'Optimal' : purityScore > 50 ? 'Fair' : 'Poor',
          battery: Math.max(0, (prev.battery || 89) - (Math.random() * 0.5)), // Mock drain
          lastUpdated: new Date().toISOString()
        };
      });
    };

    updateData(); // Run immediately
    const interval = setInterval(updateData, 15 * 60 * 1000); // 15 minutes (900000ms)

    return () => clearInterval(interval);
  }, []);

  return data;
};
