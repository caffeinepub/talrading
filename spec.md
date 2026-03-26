# TalRading

## Current State
New project. Empty backend and frontend scaffolding only.

## Requested Changes (Diff)

### Add
- Full classy business trading landing page
- Navigation with logo, nav links, and CTA buttons
- Hero section with headline, subtext, CTAs, and mock dashboard panel showing market data
- "Our Solutions" 4-card grid: Advanced Trading, Portfolio Management, Market Research, Wealth Services
- Real-Time Market Performance table with indices/forex/commodities rows and sparklines
- "The Advantage" 3-feature section: Cutting-Edge Platform, Dedicated Support, Institutional Liquidity
- Footer with links, social icons, and legal disclaimer
- Backend: market ticker data (indices, forex, commodities) with simulated price changes

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: actor exposing getMarketData() returning list of instruments with name, price, change, changePct
2. Frontend: full-page landing site matching the premium dark gold design
   - Navbar with logo and nav links
   - Hero two-column layout
   - Solutions 4-card grid
   - Market data table populated from backend
   - Advantage 3-col feature row
   - Footer
