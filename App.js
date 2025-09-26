// src/App.js
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const sampleVMData = [
  { time: '10:00', cpu: 40, memory: 55, host: 'Host 1' },
  { time: '10:05', cpu: 50, memory: 70, host: 'Host 1' },
  { time: '10:10', cpu: 30, memory: 60, host: 'Host 2' },
  { time: '10:15', cpu: 60, memory: 80, host: 'Host 3' },
];

const recommendedPlacement = {
  host: 'Host 3',
  cost: 200,
  energy: 150,
  loadBalance: 'Balanced',
};

function App() {
  const [optimizationCriterion, setOptimizationCriterion] = useState('cost');
  const [placement, setPlacement] = useState(null);
  const [vmMetrics] = useState(sampleVMData);

  const handleOptimize = () => {
    // Replace this with your backend API call
    setPlacement(recommendedPlacement);
  };

  const exportCSV = () => {
    const headers = ['Host', 'Cost', 'Energy', 'Load Balance'];
    const rows = [[placement.host, placement.cost, placement.energy, placement.loadBalance]];
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += headers.join(',') + '\n';
    rows.forEach(row => csvContent += row.join(',') + '\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.href = encodedUri;
    link.download = 'vm_placement.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(placement, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "vm_placement.json");
    document.body.appendChild(dlAnchorElem);
    dlAnchorElem.click();
    dlAnchorElem.remove();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>VM Placement Optimization Dashboard</h1>

      <div style={styles.controlPanel}>
        <label>Optimize by: </label>
        <select
          value={optimizationCriterion}
          onChange={(e) => setOptimizationCriterion(e.target.value)}
          style={styles.select}
        >
          <option value="cost">Cost</option>
          <option value="energy">Energy</option>
          <option value="load">Load</option>
        </select>
        <button onClick={handleOptimize} style={styles.optimizeButton}>
          Show Optimal Placement
        </button>
      </div>

      <div style={styles.chartSection}>
        <h2>Real-Time VM Metrics (CPU & Memory)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={vmMetrics}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cpu" stroke="#8884d8" name="CPU %" />
            <Line type="monotone" dataKey="memory" stroke="#82ca9d" name="Memory %" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.resultSection}>
        <h2>Recommended Placement</h2>
        {placement ? (
          <>
            <p><strong>Host Chosen:</strong> {placement.host}</p>
            <p><strong>Cost:</strong> {placement.cost}</p>
            <p><strong>Energy:</strong> {placement.energy}</p>
            <p><strong>Load Balance:</strong> {placement.loadBalance}</p>

            <button onClick={exportCSV} style={styles.exportButton}>Export CSV</button>
            <button onClick={exportJSON} style={styles.exportButton}>Export JSON</button>
          </>
        ) : (
          <p>No placement recommended yet. Click "Show Optimal Placement".</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 900,
    margin: '20px auto',
    padding: 20,
    backgroundColor: '#f7f9fc',
    borderRadius: 10,
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  header: {
    textAlign: 'center',
    color: '#2c3e50',
  },
  controlPanel: {
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  select: {
    marginLeft: 10,
    marginRight: 20,
    padding: 8,
    fontSize: 16,
  },
  optimizeButton: {
    padding: '10px 20px',
    backgroundColor: '#2980b9',
    color: 'white',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
  },
  chartSection: {
    marginBottom: 40,
  },
  resultSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    textAlign: 'center',
  },
  exportButton: {
    margin: '10px 10px',
    padding: '8px 15px',
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    borderRadius: 5,
    cursor: 'pointer',
  },
};

export default App;
