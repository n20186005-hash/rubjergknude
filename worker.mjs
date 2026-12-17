import openNext from './.open-next/worker.js';
export * from './.open-next/worker.js';

const canonicalHost = 'www.rubjergknude.com';

export default {
  async fetch(request, env, ctx) {
    // Check the original edge URL before asset lookup or locale rewrites.
    const url = new URL(request.url);
    if (url.hostname === 'rubjergknude.com' ||
        (url.hostname === canonicalHost && url.protocol === 'http:')) {
      url.protocol = 'https:';
      url.host = canonicalHost;
      url.port = '';
      return Response.redirect(url.href, 308);
    }

    return openNext.fetch(request, env, ctx);
  },
};
