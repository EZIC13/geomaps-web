import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    // public: usable in browser code. static: baked into the JS at build time (no server to supply it later).
    API_URL: { public: true, static: true }
});
