import React, { useState } from 'react';
import Hero from './components/Hero';
import PredictionDisplay from './components/PredictionDisplay';
import { simulatePrediction } from './utils/api';
import './index.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async (file) => {
    setLoading(true);
    try {
      // In a real app, you would send 'file' to your backend here.
      // const formData = new FormData();
      // formData.append('file', file);
      // const response = await fetch('http://localhost:5000/predict', { method: 'POST', body: formData });
      // const data = await response.json();

      const data = await simulatePrediction(file);
      setResult(data);
    } catch (error) {
      console.error("Prediction failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="app-container">
      {loading ? (
        <div className="loader-container">
          <div className="scanner"></div>
          <p className="loading-text">Analyzing Cattle Features...</p>
        </div>
      ) : result ? (
        <PredictionDisplay result={result} onReset={handleReset} />
      ) : (
        <Hero onUploadStart={handleUpload} />
      )}

      {/* Inline Loader CSS for simplicity */}
      <style>{`
        .loader-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100vh;
          text-align: center;
        }
        .scanner {
          width: 100px;
          height: 100px;
          border: 4px solid rgba(255, 255, 255, 0.1);
          border-left-color: #4CAF50;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }
        .loading-text {
          font-size: 1.5rem;
          color: #a5d6a7;
          animation: pulseText 1.5s infinite;
        }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        @keyframes pulseText { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
      `}</style>
    </div>
  );
}

export default App;
