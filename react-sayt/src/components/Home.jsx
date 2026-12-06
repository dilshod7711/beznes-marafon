import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal.jsx';
import Results from './Results.jsx';
import { Icon } from './Icon.jsx';
import { Smoke, Star, Bolt } from './Decor.jsx';
import halo from '../assets/halo.png';
import ekspert from '../assets/ekspert.jpg';

function OpenBtn({ onOpen, btnRef, id, children = 'Ariza qoldirish' }) {
  return (
    <a className="btn" href="#ariza" id={id} ref={btnRef} onClick={(e) => { e.preventDefault(); onOpen(); }}>
      <span>{children}</span><Icon name="arrow" />
    </a>
  );
}

const TAGS = [
  { big: '31 yil', text: 'biznes psixologiyada tajriba' },
  { big: 'Atigi 10 ta', text: 'tadbirkor bilan 1ga1 ishlaydi', gold: true },
  { big: '100%', text: 'kafolat: natija bo‘lmasa, pul qaytadi' }
];

const BEFORE = [
  'Kechayu kunduz ishlaysiz, lekin daromad bir joyda qotib turibdi.',
  'Pul kelsa ham ushlanmaydi: qayoqqadir ketib qoladi, qarz va xarajat ko‘payadi.',
  'Katta qadam qo‘yishdan qo‘rqasiz, o‘sishni doim “keyinroq”qa qoldirasiz.',
  'Biznes sizni boshqaradi: charchoq ko‘p, xotirjamlik yo‘q.'
];
const AFTER = [
  'Ichingizdagi pul balansi tiklanadi, daromad o‘sishiga to‘siq qolmaydi.',
  '42 kun ichida biznes daromadi kamida 2 barobar oshadi.',
  'Qarorlarni xotirjam va tez qabul qilasiz, pulni ushlab qolishni o‘rganasiz.',
  'Biznesni siz boshqarasiz: kamroq charchab, ko‘proq topasiz.'
];

const WHO = [
  ['Ishlab turgan biznes', 'G‘oya emas, aniq biznes. Soha va yosh farqi yo‘q.'],
  ['Aylanma 30 mln+', 'Oyiga kamida 30 million so‘m aylanma.'],
  ['Yuragida o‘ti bor', 'O‘sishni chin dildan xohlaydi va harakat qiladi.'],
  ['Vaqt ajrata oladi', 'Haftada bir marta Toshkentda uchrashuvga keladi.']
];

const STEPS = [
  ['Bugun', 'Ariza', 'Ism, raqam va biznesingiz haqida qisqacha.'],
  ['Keyin', 'Konsultatsiya', 'Ekspert bilan 1ga1. Narx shu yerda aytiladi.'],
  ['42 kun', '1ga1 ish', 'Haftada 1 oflayn uchrashuv, qolgani onlayn.'],
  ['Yakun', '2 barobar', 'Daromad 2 barobar. Bo‘lmasa, pul qaytadi.']
];

const QA = [
  ['Biznesga psixologiyaning nima aloqasi bor?', 'Bir bozorda ikki tadbirkor ikki xil pul topadi. Farq ichidagi pul balansida. Men shu bilan ishlayman.'],
  ['Shuncha pul to‘lab, uddalay olamanmi?', 'Siz bilan o‘zim, 1ga1 ishlayman. Natija bo‘lmasa, pulingizni qaytaraman.'],
  ['Narxi qancha?', 'Konsultatsiyada, biznesingizni ko‘rib chiqqach aytaman.'],
  ['Qachon boshlanadi?', 'Dekabrda. 10 ta o‘rin to‘lishi bilan qabul yopiladi.']
];

const PACKAGE = [
  'Ekspert bilan 42 kun, faqat 1ga1',
  'Haftada 1 marta Toshkentda oflayn uchrashuv',
  'Qolgan kunlar onlayn aloqada',
  'Miyadagi pul balansi bilan chuqur ish',
  'Guruh ham, kurator ham yo‘q: faqat ekspertning o‘zi',
  'Natija bo‘lmasa, to‘lov to‘liq qaytariladi'
];

export default function Home({ onOpen }) {
  const heroBtn = useRef(null);
  const endBtn = useRef(null);
  const endSec = useRef(null);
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
      // Sahifa oxirida (yakun/footer) ham yashiramiz, shunda pastda bo'sh joy kerak emas
      setBarOff(Boolean(onScreen(heroBtn.current) || onScreen(endBtn.current) || onScreen(endSec.current)));
    };
    check();
    const types = ['scroll', 'resize', 'load'];
    types.forEach((t) => addEventListener(t, check, { passive: true }));
    return () => types.forEach((t) => removeEventListener(t, check));
  }, []);

  return (
    <>
      {/* HERO */}
      <header className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="mast wrap"><span>Jadida Husniddinovna</span><span>Dekabr oqimi · Toshkent</span></div>
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="eyebrow">Biznes psixologiya · 42 kunlik dastur</p>
            <h1 className="hero-title"><span>42 kunda</span> <span>daromadni</span> <em>2 barobar</em> <span>oshiring</span></h1>
            <p className="hero-sub">Ekspert bilan faqat 1ga1. Ortiqcha vazifalarsiz, miyadagi pul balansi orqali.</p>
            <div className="hero-cta">
              <OpenBtn onOpen={onOpen} btnRef={heroBtn} id="heroBtn" />
              <p className="hero-note">Natija bo‘lmasa, to‘lov to‘liq qaytariladi</p>
            </div>
          </div>
          <figure className="hero-photo">
            <img src={halo} alt="Jadida Husniddinovna" width="415" height="840" />
            <figcaption>Jadida Husniddinovna<span>biznes psixolog, 31 yil tajriba</span></figcaption>
          </figure>
        </div>

        <div className="tags wrap">
          <svg className="rope" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 18 Q 160 46 330 30 T 670 34 T 1020 16" />
            <path className="rope-twist" d="M-20 18 Q 160 46 330 30 T 670 34 T 1020 16" />
          </svg>
          {TAGS.map((t, i) => (
            <Reveal key={i} className={'tag' + (t.gold ? ' tag-gold' : '')} style={{ '--r': ['-3.5deg', '1.5deg', '-2deg'][i], '--d': i * 120 + 'ms' }}>
              <i className="hole" /><i className="hole" />
              <span className="tag-icon"><Bolt /></span>
              <b>{t.big}</b>
              <p>{t.text}</p>
            </Reveal>
          ))}
        </div>
        <Smoke to="cream" seed={4} />
      </header>

      {/* KIMLAR UCHUN */}
      <section className="sec cream who">
        <div className="wrap">
          <Reveal className="head center">
            <p className="eyebrow">Dekabr oqimi</p>
            <h2>Atigi <em>10 ta</em> tadbirkor uchun</h2>
            <div className="seats" aria-hidden="true">
              {Array.from({ length: 10 }, (_, k) => <i key={k} style={{ '--k': k }} />)}
            </div>
            <p className="seats-cap"><span>10 ta o‘rin</span><span>to‘lishi bilan qabul yopiladi</span></p>
          </Reveal>
          <div className="who-grid">
            {WHO.map(([h, p], i) => (
              <Reveal key={i} className="who-card" style={{ '--d': i * 80 + 'ms' }}>
                <span className="num">0{i + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AVVAL / SO'NG */}
      <section className="sec cream book-sec">
        <div className="wrap">
          <Reveal className="head center">
            <p className="eyebrow">Bu dasturdan so‘ng siz</p>
            <h2>Charchatadigan biznesdan <em>→ pul olib keladigan</em> biznesga o‘tasiz</h2>
          </Reveal>
          <Reveal className="book">
            <div className="page">
              <h3 className="script">Dasturdan avval:</h3>
              <ul>{BEFORE.map((t, i) => <li key={i}><span className="badge"><Star /></span>{t}</li>)}</ul>
            </div>
            <div className="page">
              <h3 className="script">Dasturdan so‘ng:</h3>
              <ul>{AFTER.map((t, i) => <li key={i}><span className="badge"><Star /></span>{t}</li>)}</ul>
            </div>
          </Reveal>
        </div>
        <Smoke to="dark" seed={9} />
      </section>

      {/* 42 KUN */}
      <section className="sec dark steps-sec">
        <div className="wrap">
          <Reveal className="head center">
            <p className="eyebrow">Dastur</p>
            <h2>42 kun <em>qanday o‘tadi</em></h2>
          </Reveal>
          <ol className="steps">
            {STEPS.map(([when, h, p], i) => (
              <Reveal as="li" key={i} style={{ '--d': i * 100 + 'ms' }}>
                <div className="disc"><b>0{i + 1}</b><span className="disc-star"><Star /></span></div>
                <small>{when}</small>
                <h3>{h}</h3>
                <p>{p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* EKSPERT */}
      <section className="sec dark expert-sec">
        <div className="wrap expert">
          <Reveal as="figure" className="expert-photo">
            <img src={ekspert} alt="Jadida Husniddinovna" loading="lazy" width="618" height="900" />
            <div className="stamp"><div><span>Kafolat</span><b>100%</b><span>Pul qaytadi</span></div></div>
          </Reveal>
          <Reveal className="expert-text">
            <p className="eyebrow">Ekspert</p>
            <h2>Jadida <em>Husniddinovna</em></h2>
            <p>Biznes psixolog, 31 yillik tajriba. Tadbirkorlar bilan pul psixologiyasi bo‘yicha ishlaydi.</p>
            <p>Dasturda har bir tadbirkor bilan o‘zi shug‘ullanadi. Guruh ham, kurator ham yo‘q.</p>
            <div className="figures">
              <div><b>31</b><span>yil tajriba</span></div>
              <div><b>1ga1</b><span>ish usuli</span></div>
              <div><b>100%</b><span>kafolat</span></div>
            </div>
          </Reveal>
        </div>
        <div className="wrap qa">
          {QA.map(([q, a], i) => (
            <Reveal key={i} className="qa-card" style={{ '--d': (i % 2) * 100 + 'ms' }}>
              <h3>{q}</h3>
              <p><span>J.H.</span>{a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* NATIJALAR */}
      <section className="sec dark results-sec">
        <div className="wrap">
          <Reveal className="head center">
            <p className="eyebrow">O‘quvchilar</p>
            <h2>Natijalar</h2>
          </Reveal>
        </div>
        <Results />
        <Smoke to="cream" seed={15} />
      </section>

      {/* PAKET */}
      <section className="sec cream offer-sec">
        <div className="wrap">
          <Reveal className="head center">
            <p className="eyebrow">Dekabr oqimi</p>
            <h2>42 kunlik <em>1ga1 dastur</em></h2>
          </Reveal>
          <Reveal className="offer">
            <p className="offer-top"><span>Faqat 10 ta o‘rin</span><span>Toshkent + onlayn</span></p>
            <h3>Nimalar kiradi</h3>
            <ul>{PACKAGE.map((t, i) => <li key={i}><span className="check"><Icon name="check" /></span>{t}</li>)}</ul>
            <div className="offer-line" />
            <p className="offer-price">Narx konsultatsiyada aytiladi</p>
            <div className="offer-cta">
              <OpenBtn onOpen={onOpen} btnRef={endBtn} id="endBtn" />
            </div>
          </Reveal>
        </div>
        <Smoke to="dark" seed={21} />
      </section>

      <section className="end" ref={endSec}>
        <div className="wrap">
          <h2><em>10 ta</em> o‘rin</h2>
          <p>Ariza qoldiring, konsultatsiyaga yozamiz.</p>
        </div>
      </section>
      <footer>Jadida Husniddinovna · 2026</footer>
      <div className={'bar' + (barOff ? ' off' : '')} id="bar"><OpenBtn onOpen={onOpen} /></div>
    </>
  );
}
