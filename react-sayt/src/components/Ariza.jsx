import { useRef, useState } from 'react';
import { CONFIG } from '../config.js';
import { Icon } from './Icon.jsx';

const TURNOVER = [
  ['30 mln dan kam', '30 mln dan kam'],
  ['30–100 mln', '30–100 mln'],
  ['100–500 mln', '100–500 mln'],
  ['500 mln+', '500 mln dan ko‘p']
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function formatPhone(d) {
  return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ');
}

export default function Ariza({ onBack, onSent }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [biz, setBiz] = useState('');
  const [turnover, setTurnover] = useState('');
  const [bad, setBad] = useState({});
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const refs = { name: useRef(null), phone: useRef(null), biz: useRef(null) };

  const clearBad = (key) => { setBad((b) => ({ ...b, [key]: false })); setNote(''); };

  const onPhone = (e) => {
    let d = e.target.value.replace(/\D/g, '');
    if (d.startsWith('998') && d.length > 9) d = d.slice(3);
    d = d.slice(0, 9);
    setPhone(formatPhone(d));
    if (d.length === 9) clearBad('phone');
  };

  const submit = async (e) => {
    e.preventDefault();
    const n = name.trim();
    const digits = phone.replace(/\D/g, '');
    const business = biz.trim();
    const checks = [
      ['name', n.length >= 2, 'Ismingizni yozing.'],
      ['phone', digits.length === 9, 'Telefon raqamni to‘liq yozing.'],
      ['biz', business.length >= 2, 'Biznesingiz haqida yozing.'],
      ['turn', !!turnover, 'Oylik aylanmani tanlang.']
    ];
    setBad(Object.fromEntries(checks.map(([k, ok]) => [k, !ok])));
    const first = checks.find(([, ok]) => !ok);
    if (first) {
      setNote(first[2]);
      refs[first[0]]?.current?.focus();
      return;
    }
    setNote('');

    const value = { name: n, phone: '+998' + digits, business, turnover };
    setSending(true);
    try {
      if (CONFIG.leadEndpoint) {
        const res = await fetch(CONFIG.leadEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(value)
        });
        if (!res.ok) throw new Error(res.status);
      }
      const fits = turnover !== '30 mln dan kam';
      try { sessionStorage.setItem('jh-sent', '1'); } catch (err) { /* private mode */ }
      document.activeElement?.blur();
      setSending(false);
      setDone(true);
      await wait(1300);
      setDone(false);
      setName(''); setPhone(''); setBiz(''); setTurnover('');
      onSent(fits);
    } catch (err) {
      setNote('Yuborilmadi. Internetni tekshirib, qayta urinib ko‘ring.');
      setSending(false);
    }
  };

  const row = (key) => 'row' + (bad[key] ? ' bad' : '');

  return (
    <>
      <div className="nav"><div className="wrap"><button className="back" type="button" onClick={onBack}><Icon name="left" />Orqaga</button></div></div>
      <main className="page">
        <h1>Ariza</h1>
        <p>Ko‘rib chiqib, ekspert bilan 1ga1 konsultatsiyaga yozamiz.</p>
        <form className="form" id="form" noValidate autoComplete="off" onSubmit={submit}>
          <div className="group">
            <div className={row('name')} id="fName">
              <label htmlFor="name">Ism</label>
              <input id="name" ref={refs.name} type="text" autoComplete="off" autoCapitalize="words" maxLength={60} placeholder="Ismingiz" enterKeyHint="next"
                value={name} onChange={(e) => { setName(e.target.value); clearBad('name'); }} />
            </div>
            <div className={row('phone')} id="fPhone">
              <label htmlFor="phone">Telefon</label><span>+998</span>
              <input id="phone" ref={refs.phone} type="tel" inputMode="numeric" autoComplete="off" placeholder="90 123 45 67" enterKeyHint="next"
                value={phone} onChange={onPhone} />
            </div>
            <div className={row('biz')} id="fBiz">
              <label htmlFor="biz">Biznes</label>
              <input id="biz" ref={refs.biz} type="text" autoComplete="off" maxLength={120} placeholder="Soha, nomi" enterKeyHint="done"
                value={biz} onChange={(e) => { setBiz(e.target.value); clearBad('biz'); }} />
            </div>
          </div>
          <p className="cap label" id="turnLabel">Oylik aylanma</p>
          <div className={'group choices' + (bad.turn ? ' bad' : '')} id="fTurn" role="radiogroup" aria-labelledby="turnLabel">
            {TURNOVER.map(([v, text]) => (
              <button key={v} className="row" type="button" role="radio" aria-checked={turnover === v ? 'true' : 'false'}
                onClick={() => { setTurnover(v); clearBad('turn'); }}>
                {text}<Icon name="check" />
              </button>
            ))}
          </div>
          {note && <p className="err" id="formNote" role="alert">{note}</p>}
          <p className="fine">Ma’lumotlar faqat siz bilan bog‘lanish uchun.</p>
          <button className="btn" type="submit" id="submit" disabled={sending}>
            {sending ? <>Yuborilmoqda<span className="spin" /></> : <>Yuborish<Icon name="arrow" /></>}
          </button>
        </form>
      </main>
      {done && (
        <div className="done" id="done" role="status">
          <div className="done-box">
            <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" /><path d="M20 33l8 8 17-18" /></svg>
            Yuborildi
          </div>
        </div>
      )}
    </>
  );
}
