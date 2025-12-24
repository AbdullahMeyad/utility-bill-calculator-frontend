import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import BillCalculator from './components/BillCalculator';
import AdminPanel from './components/AdminPanel';

function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        <main>
          <Routes>
            <Route path="/" element={<BillCalculator />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
