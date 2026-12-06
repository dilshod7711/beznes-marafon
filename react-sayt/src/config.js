// Ishga tushirishdan oldin to'ldiring
const local = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);

export const CONFIG = {
  leadEndpoint: local ? '' : '/api/lead',
  // O'quvchilar natijalari. video: YouTube havolasi (youtu.be/... yoki youtube.com/shorts/...)
  results: [
    { name: '', business: '', before: '', after: '', video: 'https://youtube.com/shorts/EEsOmk11ZGw' },
    { name: '', business: '', before: '', after: '', video: 'https://youtube.com/shorts/PrGmOOToYgo' },
    { name: '', business: '', before: '', after: '', video: 'https://youtube.com/shorts/MAS-ZuOhU9k' },
    { name: '', business: '', before: '', after: '', video: 'https://youtube.com/shorts/arrqgLJOqgU' },
    { name: '', business: '', before: '', after: '', video: 'https://youtube.com/shorts/neVhM3ks_P0' }
  ]
};

export const motion = document.documentElement.classList.contains('motion');
