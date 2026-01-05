import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ConversionPage from './pages/ConversionPage';
import About from './pages/About';
import ApiPage from './pages/ApiPage';
import PricingPage from './pages/PricingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/api" element={<ApiPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/convert/:type" element={<ConversionPage />} />
        {/* Fallback or generic convert */}
        <Route path="/convert" element={<ConversionPage />} />
      </Routes>
    </Router>
  );
}

export default App;
