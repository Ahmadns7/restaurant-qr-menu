# Restaurant QR Menu & Table Ordering

A QR-code menu and table-ordering demo for a fictional Kano restaurant ("Suya & Co"), built as a portfolio piece by **Ahmad Nasir Sadiq** of [MercuReal Tech Solutions](https://mercurealtechsolutions.gt.tc).

Customers scan the QR code on their table, browse the menu on their phone, and send their order straight to the kitchen on WhatsApp — no app, no waiting to catch a waiter's eye.

## What's inside

- **Real QR code** in the header (generated with `qrcode.react`) — print one per table, each encoding that table's menu link
- **Menu browsing** — category tabs (Grills, Mains, Sides, Drinks, Desserts), live search, spice-level indicators, popular badges, and sold-out states
- **Cart** — quantity steppers on every dish, a floating order bar, and an order sheet with subtotal, 5% service charge, and total in naira
- **Table number + kitchen note** — "less pepper, extra onions" travels with the order
- **WhatsApp handoff** — checkout opens WhatsApp with the full order pre-written to the restaurant's number
- Mobile-first responsive layout, dark-mode aware, accessible labels throughout

## From demo to production

The demo sends orders through a `wa.me` link. A production version would add a kitchen dashboard (orders arrive as tickets), pay-at-table via transfer or card, and a simple admin screen so the restaurant can update prices and mark dishes sold out without a developer.

## Tech

React 19 · TypeScript · Vite · Tailwind CSS 4 · qrcode.react

## Run it

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Contact

Want QR ordering for your restaurant? Email **sadiqahmadnasir7@gmail.com** or message on [WhatsApp](https://wa.me/2347083947529).
