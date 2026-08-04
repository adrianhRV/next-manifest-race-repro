# next dev: prerender-manifest.json corruption under concurrent cold requests

Minimal reproduction for a `next dev` bug: concurrent first requests to two or
more dynamic routes with `generateStaticParams` race an unlocked
read-modify-write of `.next/dev/prerender-manifest.json`
(`DevServer.loadStaticPaths`). When the race lands, the file is torn on disk
and **every** route returns 500 (`SyntaxError: Unexpected non-whitespace
character after JSON at position N`) until the dev server restarts.

Reproduced on next 16.2.6, 16.3.0, and 16.3.1-canary.1. Dev server only —
`next build` writes the manifest once, serially.

## Reproduce

```bash
npm install
rm -rf .next && npm run dev   # cold start on :3100
# in a second terminal, once the server is ready:
./hammer.sh
```

`hammer.sh` fires 20 parallel requests at each of the 4 routes, then probes
each route serially. The race is probabilistic — repeat from the cold start if
the probes come back 200 (typically tears within 1–5 attempts). Check the
manifest directly:

```bash
node -e "try{JSON.parse(require('fs').readFileSync('.next/dev/prerender-manifest.json','utf8'));console.log('VALID')}catch(e){console.log('CORRUPT:',e.message)}"
```

The app is intentionally boring: four static JSX routes, one-entry
`generateStaticParams` each, empty `next.config.ts`, no fetching, no cache
directives.
