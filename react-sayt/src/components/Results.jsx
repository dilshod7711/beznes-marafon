import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config.js';
import { Icon } from './Icon.jsx';

function youtubeId(url) {
  const m = String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : '';
}

// YouTube IFrame API ni bir marta yuklaydi
let ytPromise;
function loadYT() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!ytPromise) {
    ytPromise = new Promise((resolve, reject) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); resolve(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { ytPromise = null; reject(new Error('yt')); };
      document.head.appendChild(s);
    });
  }
  return ytPromise;
}

// Bir vaqtda faqat bitta video: yangisi bosilishi bilan eskisi to'xtaydi
let activeCard = null;
function takeOver(card) {
  if (activeCard && activeCard !== card) activeCard.stop();
  activeCard = card;
}

// O'z pleyerimiz: YouTube tugmalari, nomi va logotipi ko'rinmaydi
function Player({ id }) {
  const box = useRef(null);
  const host = useRef(null);
  const player = useRef(null);
  const ready = useRef(false);
  const wantPlay = useRef(false);
  const native = useRef(false);
  const card = useRef(null);
  const [state, setState] = useState('idle'); // idle | loading | playing | paused
  const [prog, setProg] = useState(0);
  const [muted, setMuted] = useState(false);
  const [full, setFull] = useState(false);
  const [thumb, setThumb] = useState('https://i.ytimg.com/vi/' + id + '/oardefault.jpg');

  if (!card.current) {
    card.current = {
      stop() {
        wantPlay.current = false;
        const p = player.current;
        if (ready.current && p) { try { p.pauseVideo(); } catch (err) { /* */ } }
        setState((s) => (s === 'idle' ? 'idle' : s === 'loading' && !ready.current ? 'idle' : 'paused'));
      }
    };
  }

  useEffect(() => () => {
    if (activeCard === card.current) activeCard = null;
    try { player.current && player.current.destroy(); } catch (err) { /* */ }
  }, []);

  // Progress chizig'i
  useEffect(() => {
    if (state !== 'playing') return;
    const t = setInterval(() => {
      const p = player.current;
      if (!p || !p.getDuration) return;
      const d = p.getDuration();
      if (d) setProg(p.getCurrentTime() / d);
    }, 250);
    return () => clearInterval(t);
  }, [state]);

  function exitFull() {
    if (native.current) {
      native.current = false;
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit && (document.fullscreenElement || document.webkitFullscreenElement)) exit.call(document);
    }
    setFull(false);
  }

  // To'liq ekran: Esc, tizim fullscreen'dan chiqish, sahifa aylanmasin
  useEffect(() => {
    if (!full) return;
    const onChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (native.current && !fsEl) { native.current = false; setFull(false); }
    };
    const onKey = (e) => { if (e.key === 'Escape') exitFull(); };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
      removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [full]);

  const create = () => {
    setState('loading');
    loadYT().then((YT) => {
      const el = document.createElement('div');
      host.current.appendChild(el);
      player.current = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com',
        videoId: id,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3,
          modestbranding: 1, playsinline: 1, rel: 0, cc_load_policy: 0,
          origin: location.origin
        },
        events: {
          onReady: (e) => {
            ready.current = true;
            if (!wantPlay.current) { e.target.pauseVideo(); setState('idle'); return; }
            e.target.playVideo();
            // Brauzer ovozli avtoplayni to'xtatsa, ovozsiz boshlaymiz
            setTimeout(() => {
              const s = e.target.getPlayerState();
              if (wantPlay.current && (s === -1 || s === 5)) { e.target.mute(); setMuted(true); e.target.playVideo(); }
            }, 1500);
          },
          onStateChange: (e) => {
            if (e.data === 1) {
              if (!wantPlay.current) { e.target.pauseVideo(); return; }
              takeOver(card.current);
              setState('playing');
            } else if (e.data === 2) {
              setState('paused');
            } else if (e.data === 0) {
              wantPlay.current = false;
              e.target.pauseVideo();
              e.target.seekTo(0, true);
              setProg(0);
              setState('paused');
            }
          }
        }
      });
    }).catch(() => setState('idle'));
  };

  const play = () => {
    if (!/^https?:$/.test(location.protocol)) {
      open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
      return;
    }
    takeOver(card.current);
    wantPlay.current = true;
    if (!player.current) return create();
    if (ready.current) player.current.playVideo();
    else setState('loading');
  };

  const tap = () => {
    if (state === 'playing') {
      wantPlay.current = false;
      player.current.pauseVideo();
    } else if (state !== 'loading') {
      play();
    }
  };

  const seek = (e) => {
    e.stopPropagation();
    const p = player.current;
    if (!ready.current || !p) return;
    const r = e.currentTarget.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    p.seekTo(f * p.getDuration(), true);
    setProg(f);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const p = player.current;
    if (!ready.current || !p) return;
    if (muted) p.unMute(); else p.mute();
    setMuted(!muted);
  };

  const toggleFull = (e) => {
    e.stopPropagation();
    if (full) return exitFull();
    setFull(true);
    const el = box.current;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) {
      try {
        const r = req.call(el);
        native.current = true;
        if (r && r.catch) r.catch(() => { native.current = false; });
      } catch (err) { native.current = false; }
    }
    if (state !== 'playing') play();
  };

  const playing = state === 'playing';
  const cls = ['res-video', 'vp', playing && 'is-playing', state !== 'idle' && 'is-started', full && 'full'].filter(Boolean).join(' ');
  return (
    <div className={cls} ref={box}>
      <div className="yt-host" ref={host} />
      <img className="vp-thumb" src={thumb} alt="" loading="lazy"
        onError={() => setThumb('https://i.ytimg.com/vi/' + id + '/hqdefault.jpg')} />
      <button className="res-play" type="button" onClick={tap} aria-label={playing ? 'Pauza' : 'Videoni ko‘rish'}>
        <span>{state === 'loading' ? <i className="spin" /> : <Icon name="play" />}</span>
      </button>
      <div className="yt-bar">
        <button className="yt-track" type="button" onClick={seek} aria-label="Videoni surish">
          <span><b style={{ width: prog * 100 + '%' }} /></span>
        </button>
        {state !== 'idle' && (
          <button className="yt-btn" type="button" onClick={toggleMute} aria-label={muted ? 'Ovozni yoqish' : 'Ovozni o‘chirish'}>
            <Icon name={muted ? 'mute' : 'sound'} />
          </button>
        )}
        <button className="yt-btn" type="button" onClick={toggleFull} aria-label={full ? 'Kichraytirish' : 'To‘liq ekran'}>
          <Icon name={full ? 'shrink' : 'full'} />
        </button>
      </div>
    </div>
  );
}

function Result({ r, i }) {
  const id = youtubeId(r.video);
  return (
    <article className="res">
      {id
        ? <Player id={id} />
        : <div className="res-video"><div className="res-empty"><Icon name="video" />Video tez orada</div></div>}
      <h3>{r.name || (i + 1) + '-o‘quvchi'}</h3>
      <p>{r.before && r.after ? <>{r.before} → <b>{r.after}</b></> : (r.business || 'Biznesi')}</p>
    </article>
  );
}

export default function Results() {
  return (
    <div className="results" id="results">
      {CONFIG.results.map((r, i) => <Result key={i} r={r} i={i} />)}
    </div>
  );
}
