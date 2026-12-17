import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Workers Builds runs npm run build before Wrangler delegates deployment to OpenNext.
export default {
  ...defineCloudflareConfig(),
  buildCommand: 'npm run build:next',
};
