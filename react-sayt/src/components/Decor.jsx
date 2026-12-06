// Bo'limlar orasidagi tutun o'tishi va qog'oz kartochkalar uchun bezaklar

// Tutun: yuqoridan shaffof, pastga qarab "to" rangiga o'tadi, cheti bulutsimon
export function Smoke({ to = 'cream', seed = 3, flip = false }) {
  const id = 'smk' + seed + to + (flip ? 'f' : '');
  return (
    <div className={'smoke smoke-' + to + (flip ? ' flip' : '')} aria-hidden="true">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
        <defs>
          <filter colorInterpolationFilters="sRGB" id={id + 'a'} x="-20%" y="-30%" width="140%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.011" numOctaves="5" seed={seed} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="260" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="1.2" />
          </filter>
          <filter colorInterpolationFilters="sRGB" id={id + 'b'} x="-20%" y="-30%" width="140%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.03" numOctaves="4" seed={seed + 7} result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="180" xChannelSelector="G" yChannelSelector="R" />
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <linearGradient id={id + 'g'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0" />
            <stop offset=".2" stopColor="currentColor" stopOpacity="0" />
            <stop offset=".42" stopColor="currentColor" stopOpacity=".92" />
            <stop offset=".55" stopColor="currentColor" stopOpacity="1" />
            <stop offset="1" stopColor="currentColor" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={id + 'h'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0" />
            <stop offset=".1" stopColor="currentColor" stopOpacity="0" />
            <stop offset=".4" stopColor="currentColor" stopOpacity=".45" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".7" />
          </linearGradient>
        </defs>
        <rect className="smoke-haze" x="-200" y="-40" width="1840" height="760" fill={'url(#' + id + 'h)'} filter={'url(#' + id + 'b)'} />
        <rect x="-200" y="0" width="1840" height="760" fill={'url(#' + id + 'g)'} filter={'url(#' + id + 'a)'} />
      </svg>
    </div>
  );
}

// Qog'oz donadorligi (grain) — CSS fon sifatida ishlatiladi
export function Grain() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="grain-f">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" />
      </filter>
    </svg>
  );
}

export function Star() {
  return <svg className="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.3 6.37L12 17l-5.72 3.22 1.3-6.37L2.8 9.45l6.45-.75z" /></svg>;
}

export function Bolt() {
  return <svg className="bolt" viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2L5 13.5h6L9.5 22 19 9.5h-6z" /></svg>;
}
