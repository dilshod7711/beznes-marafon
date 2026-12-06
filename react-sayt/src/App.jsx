import { useEffect, useLayoutEffect, useState } from 'react';
import { motion } from './config.js';
import { Sprite } from './components/Icon.jsx';
import Home from './components/Home.jsx';
import Ariza from './components/Ariza.jsx';
import Rahmat from './components/Rahmat.jsx';

function sent() {
  try { return !!sessionStorage.getItem('jh-sent'); } catch (err) { return false; }
}

// Hash bo'yicha sahifa: '' (bosh), 'ariza', 'rahmat'
function normalize(id) {
  if (id === 'rahmat' && !sent()) return '';
  return ['ariza', 'rahmat'].includes(id) ? id : '';
}
const fromHash = () => normalize(location.hash.slice(1));

export default function App() {
  const [view, setView] = useState(fromHash);
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const sync = () => setView(fromHash());
    addEventListener('hashchange', sync);
    addEventListener('popstate', sync);
    return () => {
      removeEventListener('hashchange', sync);
      removeEventListener('popstate', sync);
    };
  }, []);

  useLayoutEffect(() => { scrollTo(0, 0); }, [view]);

  const go = (id) => {
    if (location.hash.slice(1) === id) return setView(normalize(id));
    if (id) location.hash = id;
    else history.pushState('', '', location.pathname + location.search);
    setView(normalize(id));
  };

  const onSent = (ok) => {
    setFits(ok);
    location.replace('#rahmat');
  };

  const cls = 'view' + (motion && view ? ' enter' : '');
  return (
    <>
      <Sprite />
      <div className={cls} id={view || 'home'} key={view || 'home'}>
        {view === '' && <Home onOpen={() => go('ariza')} />}
        {view === 'ariza' && <Ariza onBack={() => go('')} onSent={onSent} />}
        {view === 'rahmat' && <Rahmat fits={fits} onBack={() => go('')} />}
      </div>
    </>
  );
}
