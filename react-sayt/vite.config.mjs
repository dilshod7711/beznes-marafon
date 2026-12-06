import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

// Kompyuterda (npm run dev) ham /api/lead ishlashi uchun:
// Vercel'dagi api/lead.js ni shu yerda ishga tushiradi, BOT_TOKEN va CHAT_ID ni .env faylidan oladi.
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/lead', async (req, res) => {
        const env = loadEnv('development', process.cwd(), '');
        if (env.BOT_TOKEN) process.env.BOT_TOKEN = env.BOT_TOKEN;
        if (env.CHAT_ID) process.env.CHAT_ID = env.CHAT_ID;

        let raw = '';
        for await (const chunk of req) raw += chunk;
        req.body = raw;
        res.status = (code) => { res.statusCode = code; return res; };
        res.json = (data) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(data)); };

        try {
          const file = require.resolve('./api/lead.js');
          delete require.cache[file];
          await require(file)(req, res);
        } catch (err) {
          console.error(err);
          res.status(500).json({ ok: false, error: String(err.message || err) });
        }
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), localApi()]
});
