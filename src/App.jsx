import { useState } from 'react';
import Bento from './components/Bento/Bento';
import Cards from './components/Cards/Cards';
import Detection from './components/Detection/Detection';
import ToggleButton from './components/ToggleButton/ToggleButton';
import { portfolioData } from './data/portfolioData';

const LAYOUTS = ['detection', 'bento', 'cards'];
const VIEWS = { detection: Detection, bento: Bento, cards: Cards };

// ?view=cards in the URL wins, then the visitor's last choice, then Detection.
function initialLayout() {
  const fromUrl = new URLSearchParams(window.location.search).get('view');
  if (LAYOUTS.includes(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem('layout');
    if (LAYOUTS.includes(saved)) return saved;
  } catch { /* storage blocked: fall back to default */ }
  return 'detection';
}

function App() {
  const [layout, setLayout] = useState(initialLayout);

  const change = (next) => {
    setLayout(next);
    try { localStorage.setItem('layout', next); } catch { /* ignore */ }
  };

  const View = VIEWS[layout];

  return (
    <>
      <View data={portfolioData} />
      <ToggleButton layout={layout} onChange={change} />
    </>
  );
}

export default App;
