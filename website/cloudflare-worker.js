// The Cloudflare Worker behind repstamp.com. This is a copy for reference: the live one is
// edited in the Cloudflare dashboard (Workers & Pages > repstamp-website).
// It serves this repo's website/ folder from GitHub Pages, so merging to main updates the site.
const SITE = 'https://thetroglodyte-007.github.io/repstamp-site';
const MOVED = { '/index.html': '/', '/privacy': '/privacy.html', '/privacy/': '/privacy.html' };
const NOT_FOUND = '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | RepStamp</title><body style="margin:0;padding:96px 24px;background:#111216;color:#f4f5f7;font:500 18px/1.55 system-ui,sans-serif;text-align:center"><h1>Page not found</h1><p><a href="/" style="color:#ff4a1c">Go to RepStamp</a></p>';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = MOVED[url.pathname] || url.pathname;
    // One address per page: https, no www.
    if (url.protocol === 'http:' || url.hostname === 'www.repstamp.com' || path !== url.pathname) {
      return Response.redirect('https://repstamp.com' + path + url.search, 301);
    }
    const res = await fetch(SITE + (path === '/privacy.html' ? '' : '/website') + path);
    // A real "not found", so search engines don't take missing pages for copies of the home page.
    if (res.status === 404) return new Response(NOT_FOUND, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
    return res;
  },
};
