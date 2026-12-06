import { useState } from 'react';
import { CONFIG } from '../config.js';
import { Icon } from './Icon.jsx';

function youtubeId(url) {
  const m = String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : '';
}

function Result({ r, i }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(r.video);

  const play = () => {
    if (!/^https?:$/.test(location.protocol)) {
      open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
      return;
    }
    setPlaying(true);
  };

  let media;
  if (id && playing) {
    media = (
      <iframe
        src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1'}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        title="O‘quvchi natijasi"
      />
    );
  } else if (id) {
    media = (
      <>
        <img src={'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'} alt="" loading="lazy" />
        <button className="res-play" type="button" aria-label="Videoni ko‘rish" onClick={play}>
          <span><Icon name="play" /></span>
        </button>
      </>
    );
  } else {
    media = <div className="res-empty"><Icon name="video" />Video tez orada</div>;
  }

  return (
    <article className="res">
      <div className="res-video">{media}</div>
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
