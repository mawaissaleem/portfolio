import React, { useState } from 'react';
import Terminal from './components/Terminal/Terminal';
import Modern from './components/Modern/Modern';
import ToggleButton from './components/ToggleButton/ToggleButton';
import { portfolioData } from './data/portfolioData';
import './App.css';

function App() {
  const [mode, setMode] = useState('modern');

  const handleToggle = () => {
    setMode(prevMode => prevMode === 'modern' ? 'terminal' : 'modern');
  };

  return (
    <div className="app">
      <ToggleButton mode={mode} onToggle={handleToggle} />
      {mode === 'modern' ? (
        <Modern data={portfolioData} />
      ) : (
        <Terminal data={portfolioData} />
      )}
    </div>
  );
}

export default App;