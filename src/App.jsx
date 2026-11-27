import { useState } from 'react';
import Bento from './components/Bento/Bento';
import Cards from './components/Cards/Cards';
import ToggleButton from './components/ToggleButton/ToggleButton';
import { portfolioData } from './data/portfolioData';

const LAYOUTS = ['bento', 'cards'];

// ?view=cards in the URL wins, then the visitor's last choice, then Bento.
function initialLayout() {
  const fromUrl = new URLSearchParams(window.location.search).get('view');
  if (LAYOUTS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('layout');
    if (LAYOUTS.includes(saved)) return saved;
  } catch { /* storage blocked: fall back to default */ }
  return 'bento';
}

function App() {
  const [layout, setLayout] = useState(initialLayout);

  const change = (next) => {
    setLayout(next);
    try { localStorage.setItem('layout', next); } catch { /* ignore */ }
  };

  return (
    <>
      {layout === 'cards' ? <Cards data={portfolioData} /> : <Bento data={portfolioData} />}
      <ToggleButton layout={layout} onChange={change} />
    </>
  );
}

export default App;
