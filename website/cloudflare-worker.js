// The Cloudflare Worker behind repstamp.com. This is a copy for reference: the live one is
// edited in the Cloudflare dashboard (Workers & Pages > repstamp-website).
// It serves this repo's website/ folder from GitHub Pages, so merging to main updates the site.
const SITE = 'https://thetroglodyte-007.github.io/repstamp-site';

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname === 'www.repstamp.com') {
      url.hostname = 'repstamp.com';
      return Response.redirect(url.href, 301);
    }
    const path = url.pathname === '/privacy' ? '/privacy.html' : url.pathname;
    const res = await fetch(SITE + (path === '/privacy.html' ? '' : '/website') + path);
    if (res.status === 404) return Response.redirect('https://repstamp.com/', 302);
    return res;
  },
};
