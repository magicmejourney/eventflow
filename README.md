# EventFlow — demo

A working preview of the events-business workflow: inquiry → confirmed event → auto-generated staff tasks + materials order list, with inventory.

Built with Vite + React. No backend — all data is in-memory sample data for the demo.

## Run locally

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Deploy to Vercel (get a shareable link)

**Easiest — Vercel CLI:**
```bash
npm install -g vercel      # one-time
npm install                # if you haven't already
vercel                     # first run: follow prompts, accept defaults
vercel --prod              # gives you the final public link to send the client
```
Vercel auto-detects Vite. Build command `npm run build`, output dir `dist` — all default, just press enter through the prompts.

**Or via GitHub + vercel.com:**
1. `git init && git add . && git commit -m "eventflow demo"`
2. Push to a new GitHub repo.
3. On vercel.com → New Project → import the repo → Deploy. Done.

## Customizing with the client's real data

Open `src/App.jsx`. Edit the three blocks at the top:
- `MATERIALS0` — their materials (name, unit, current stock)
- `ACTIVITIES0` — their activities, each with its bill of materials `[materialId, qty]`
- `SEED` — a couple of real example bookings (inquiries + confirmed)

Save, redeploy (`vercel --prod`), send the new link. That's the whole loop.
