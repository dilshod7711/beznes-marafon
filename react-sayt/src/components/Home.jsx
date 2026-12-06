import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import Results from './Results.jsx';
import { Icon } from './Icon.jsx';
import halo from '../assets/halo.png';
import ekspert from '../assets/ekspert.jpg';

function OpenBtn({ onOpen, btnRef, id }) {
  return (
    <a className="btn" href="#ariza" id={id} ref={btnRef} onClick={(e) => { e.preventDefault(); onOpen(); }}>
      Ariza qoldirish<Icon name="arrow" />
    </a>
  );
}

export default function Home({ onOpen }) {
  const heroBtn = useRef(null);
  const endBtn = useRef(null);
  const [barOff, setBarOff] = useState(true);

  // Pastki yopishqoq tugma: hero yoki yakundagi tugma ko'rinib tursa yashirinadi
  useEffect(() => {
    const check = () => {
      const vh = innerHeight;
      const onScreen = (el) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.width && r.bottom > 0 && r.top < vh;
      };
      setBarOff(Boolean(onScreen(heroBtn.current) || onScreen(endBtn.current)));
    };
    check();
    const types = ['scroll', 'resize', 'load'];
    types.forEach((t) => addEventListener(t, check, { passive: true }));
    return () => types.forEach((t) => removeEventListener(t, check));
  }, []);

  return (
    <>
      <div className="mast"><div className="wrap label"><span>Jadida Husniddinovna</span><span>Dekabr · Toshkent</span></div></div>

      <header className="front">
        <div className="wrap">
          <p className="kicker label"><span>Biznes psixologiya</span><span>42 kunlik dastur</span></p>
          <div className="front-grid">
            <h1>Daromad <span>2 barobar</span></h1>
            <figure className="front-photo">
              <img src={halo} alt="Jadida Husniddinovna" width="415" height="840" />
              <figcaption>Jadida Husniddinovna, biznes psixolog</figcaption>
            </figure>
            <p className="lead">Ekspert bilan 42 kun, faqat 1ga1. Ortiqcha vazifalarsiz, miyadagi pul balansi orqali. Natija bo‘lmasa, to‘lov to‘liq qaytariladi.</p>
            <div>
              <div className="figures">
                <div><b>31 yil</b><span>tajriba</span></div>
                <div><b>42 kun</b><span>dastur</span></div>
                <div><b>10 ta</b><span>o‘rin</span></div>
              </div>
              <OpenBtn onOpen={onOpen} btnRef={heroBtn} id="heroBtn" />
              <p className="small">Narx konsultatsiyada aytiladi</p>
            </div>
          </div>
        </div>
      </header>

      <section className="block dark">
        <div className="wrap">
          <span className="label">Dekabr oqimi</span>
          <h2>Atigi 10 ta tadbirkor</h2>
          <Reveal>
            <div className="seats" aria-hidden="true">
              {Array.from({ length: 10 }, (_, k) => <i key={k} style={{ '--k': k }} />)}
            </div>
            <p className="seats-cap label"><span>1</span><span>10</span></p>
          </Reveal>
          <ol className="points">
            <li><b>01</b><div><h3>Ishlab turgan biznes</h3><p>G‘oya emas, aniq biznes. Soha va yosh farqi yo‘q.</p></div></li>
            <li><b>02</b><div><h3>Aylanma 30 mln+</h3><p>Oyiga kamida 30 million so‘m.</p></div></li>
            <li><b>03</b><div><h3>Yuragida o‘ti bor</h3><p>O‘sishni chin dildan xohlaydi.</p></div></li>
            <li><b>04</b><div><h3>Vaqt ajrata oladi</h3><p>Haftada bir marta Toshkentda uchrashuvga keladi.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <span className="label">Dastur</span>
          <h2>42 kun qanday o‘tadi</h2>
          <Reveal as="ol" className="line">
            <li><b>01</b><small>Bugun</small><h3>Ariza</h3><p>Ism, raqam va biznesingiz.</p></li>
            <li><b>02</b><small>Keyin</small><h3>Konsultatsiya</h3><p>Ekspert bilan 1ga1, narx shu yerda.</p></li>
            <li><b>03</b><small>42 kun</small><h3>1ga1 ish</h3><p>Haftada 1 oflayn, qolgani onlayn.</p></li>
            <li><b>04</b><small>Yakun</small><h3>2 barobar</h3><p>Bo‘lmasa, pul qaytadi.</p></li>
          </Reveal>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="label">Savol-javob</span>
          <h2>Ekspertga savollar</h2>
          <div className="qa">
            <Reveal><h3>Biznesga psixologiyaning nima aloqasi bor?</h3><p>Bir bozorda ikki tadbirkor ikki xil pul topadi. Farq ichidagi pul balansida. Men shu bilan ishlayman.</p></Reveal>
            <Reveal><h3>Shuncha pul to‘lab, uddalay olamanmi?</h3><p>Siz bilan o‘zim, 1ga1 ishlayman. Natija bo‘lmasa, pulingizni qaytaraman.</p></Reveal>
            <Reveal><h3>Narxi qancha?</h3><p>Konsultatsiyada, biznesingizni ko‘rib chiqqach aytaman.</p></Reveal>
            <Reveal><h3>Qachon boshlanadi?</h3><p>Dekabrda. 10 ta o‘rin to‘lishi bilan qabul yopiladi.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="label">Ekspert</span>
          <h2>Jadida Husniddinovna</h2>
          <div className="about">
            <Reveal as="figure" className="about-photo"><img src={ekspert} alt="Jadida Husniddinovna" loading="lazy" width="619" height="900" /></Reveal>
            <Reveal className="about-text">
              <p>Biznes psixolog, 31 yillik tajriba. Tadbirkorlar bilan pul psixologiyasi bo‘yicha ishlaydi.</p>
              <p>Dasturda har bir tadbirkor bilan o‘zi shug‘ullanadi. Guruh ham, kurator ham yo‘q.</p>
              <div className="figures">
                <div><b>31</b><span>yil tajriba</span></div>
                <div><b>1ga1</b><span>ish usuli</span></div>
                <div><b>100%</b><span>kafolat</span></div>
              </div>
              <Reveal className="stamp"><div><span>Kafolat</span><b>100%</b><span>Pul qaytadi</span></div></Reveal>
              <p className="guarantee">42 kunda daromad kamida 2 barobar oshmasa, to‘lov to‘liq qaytariladi.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="block dark">
        <div className="wrap">
          <span className="label">O‘quvchilar</span>
          <h2>Natijalar</h2>
        </div>
        <Results />
      </section>

      <section className="end">
        <div className="wrap">
          <h2>10 ta o‘rin</h2>
          <p>Ariza qoldiring, konsultatsiyaga yozamiz.</p>
          <OpenBtn onOpen={onOpen} btnRef={endBtn} id="endBtn" />
        </div>
      </section>
      <footer className="label">Jadida Husniddinovna · 2026</footer>
      <div className={'bar' + (barOff ? ' off' : '')} id="bar"><OpenBtn onOpen={onOpen} /></div>
    </>
  );
}
