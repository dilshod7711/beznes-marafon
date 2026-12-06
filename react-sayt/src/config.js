// Ishga tushirishdan oldin to'ldiring
const local = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);

export const CONFIG = {
  leadEndpoint: local ? '' : '/api/lead',
  // O'quvchilar natijalari. video: YouTube havolasi (youtu.be/... yoki youtube.com/shorts/...)
  results: [
    { name: '', business: '', before: '', after: '', video: '' },
    { name: '', business: '', before: '', after: '', video: '' },
    { name: '', business: '', before: '', after: '', video: '' },
    { name: '', business: '', before: '', after: '', video: '' }
  ]
};

export const motion = document.documentElement.classList.contains('motion');
