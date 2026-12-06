# Jadida Husniddinovna — 42 kunlik dastur sayti (React)

Dizayn eski sayt bilan bir xil, faqat kod React (Vite) da.

## Qayerda nima
- `src/components/Home.jsx` — bosh sahifa matnlari
- `src/components/Ariza.jsx` — ariza formasi
- `src/components/Rahmat.jsx` — "Qabul qilindi" sahifasi
- `src/config.js` — o'quvchilar videolari (`results`: ism, biznes, oldin/keyin, YouTube havola)
- `src/styles.css` — dizayn
- `src/assets/` — rasmlar
- `api/lead.js` — arizani Telegram botga yuboradi

## Kompyuterda ko'rish
```
npm install
npm run dev
```

## Vercel
Hamma faylni GitHub'ga yuklang, Vercel'da loyiha oching (Framework: Vite — `vercel.json` buni o'zi aytadi).
Settings > Environment Variables:
- BOT_TOKEN — bot tokeni
- CHAT_ID — botga Start bosgan odamning raqami (bir nechta bo'lsa vergul bilan)

Keyin Redeploy. Tokenni GitHub'ga yozmang.
