import { Icon } from './Icon.jsx';

export default function Rahmat({ fits, onBack }) {
  return (
    <>
      <div className="nav"><div className="wrap"><button className="back" type="button" onClick={onBack}><Icon name="left" />Bosh sahifa</button></div></div>
      <main className="page thanks">
        <span className="eyebrow">Ariza</span>
        <h1>{fits ? 'Qabul qilindi' : 'Rahmat'}</h1>
        <p style={{ marginTop: 8, color: 'var(--ink)' }}>
          {fits
            ? 'Tez orada qo‘ng‘iroq qilib, konsultatsiya vaqtini kelishamiz.'
            : 'Bu dastur oylik aylanmasi 30 mln so‘mdan ko‘p bizneslar uchun. Ma’lumotingizni saqladik, mos imkoniyat bo‘lsa bog‘lanamiz.'}
        </p>
        {fits && (
          <ol className="steps-list">
            <li><b>01</b><span>Qo‘ng‘irog‘imizni kuting</span></li>
            <li><b>02</b><span>Ekspert bilan 1ga1 konsultatsiya</span></li>
            <li><b>03</b><span>Dekabr oqimidagi 10 ta o‘rindan biri</span></li>
          </ol>
        )}
      </main>
    </>
  );
}
