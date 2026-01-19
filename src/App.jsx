import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import IntegrationCentre from './pages/IntegrationCentre';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/Settings/Integrations" replace />} />
        <Route element={<Layout />}>
        <Route path="/Settings/Integrations" element={<IntegrationCentre />} />
        </Route>
      </Routes>
    </Router>
  );
}
  
export default App;
