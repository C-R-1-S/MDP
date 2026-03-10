import { useState, useEffect } from 'react';

export const useWaterData = () => {
  const [data, setData] = useState({
    tds: null,
    pressure: null,
    depth: null,
    temperature: null,
    turbidity: null,
    purity: null,
    status: 'Waiting...',
    lastUpdated: null
  });

  // Replace with the IP address of your ESP32 (e.g., 'http://192.168.1.100')
  const ESP32_IP = "http://10.169.17.37"; // Using localhost stub for now, change to ESP32 IP

  useEffect(() => {
    const fetchRealData = async () => {
      try {
        const response = await fetch(`${ESP32_IP}/api/water-data`);
        if (!response.ok) throw new Error('ESP32 not reachable');

        const sensorData = await response.json();

        // Calculate Purity based on the real TDS
        let purityScore = 100;
        if (sensorData.tds > 150) purityScore -= (sensorData.tds - 150) * 0.2;
        if (sensorData.tds < 50) purityScore -= (50 - sensorData.tds) * 0.5;
        purityScore = Math.max(0, Math.min(100, purityScore));

        setData({
          tds: sensorData.tds,
          pressure: sensorData.pressure,
          depth: sensorData.depth,
          temperature: sensorData.temperature,
          turbidity: sensorData.turbidity,
          purity: Math.round(purityScore),
          status: purityScore > 80 ? 'Optimal' : purityScore > 50 ? 'Fair' : 'Poor',
          lastUpdated: new Date().toISOString()
        });

      } catch (error) {
        console.error("Error fetching data from ESP32:", error);
        // Optionally update status to indicate connection failure
        // setData(prev => ({ ...prev, status: 'Offline' }));
      }
    };

    fetchRealData(); // Run immediately
    const interval = setInterval(fetchRealData, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return data;
};
