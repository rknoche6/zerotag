import { bindings, defineConfig, defineWorker } from "cf/config";

// Hosted collector on Cloudflare Workers. `npm run deploy` builds public/zt.js and deploys.
export default defineConfig({
  accountId: "448eb7036496534172b5b559348d89d1",
  worker: defineWorker({
    name: "zerotag",
    entrypoint: "./worker/index.js",
    compatibilityDate: "2026-12-19",
    // process.env in api/ and lib/ reads the bindings below.
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    observability: { enabled: true },
    domains: ["t.p001.ai"],
    env: {
      // Upstash Redis: raw event streams, daily rollups, rate-limit counters.
      KV_REST_API_URL: bindings.secret(),
      KV_REST_API_TOKEN: bindings.secret(),
      // Salt for cookieless visitor hashes and rate-limit IP hashes.
      ZT_SALT: bindings.secret(),
      // Bearer key for /api/stats.
      ZT_STATS_KEY: bindings.secret(),
      // Webhook sink: every batch is forwarded to zerotag adapt, which turns exposures and
      // conversions into bandit rewards. The secret is adapt's ADAPT_INGEST_SECRET.
      ZT_WEBHOOK_URL: bindings.text("https://adapt.p001.ai/api/ingest"),
      ZT_WEBHOOK_SECRET: bindings.secret(),
    },
  }),
});
