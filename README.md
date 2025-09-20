# EconoDeal v15
- Dark theme, sticky filter toolbar (search, retailer, category, % discount, price min/max, sort)
- FR / EN / ES
- Top 10 global + by retailer (toggle)
- Investors tab with Keepa proxy (/api/keepa-graph) + monthly sales chart
- Demo counters via query string: ?demo=1&demoVisits=10876&demoUniques=3800

## Deploy on Vercel
1) Push to GitHub and import to Vercel (or drag the folder in Vercel).
2) Add env var `KEEPA_KEY`.
3) Open the site. Keepa works in the Investors tab.

## Local preview
Open `index.html` in your browser. (Keepa proxy won't work locally; only after deploy.)