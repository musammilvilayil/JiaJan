# JiaJan

The shop for JiaJan: herbal lip and cheek tints and herbal soaps, made by hand in Chelamattom, Perumbavoor. Visitors fill a bag and send the order as one WhatsApp message to 75588 88422. There is no online payment.

## Run it

```
npm install
npm run dev      # http://localhost:5190
npm run build    # static site in dist/
npm run lint
```

## Pages

- `/`: home, with featured products and the ranges.
- `/shop` (`?c=tint`, `?c=soap`): all products with search and sort.
- `/product/<name>`: one page for each of the nine products.

The build writes a real HTML file for each page, so `dist/` can go on any static host at the domain root.

## Where things live

- `src/data/catalog.js`: every product, price and the contact details.
- `src/pages/`, `src/components/`: the pages and their parts.
- `src/lib/`: router, bag, WhatsApp message.
- `src/styles/`: `shop.css` and `pages.css`.
- `src/components/Hero.jsx`: poster carousel (`FlexCarousel`, from React Bits); `PosterCard.jsx`: the card that turns over (`FlipCard`, from React Bits).
- `public/img/`: `posters/` for the drifting wall on the home page (`src/components/DriftWall/`, from React Bits), product cut-outs, `scene/` photos cropped from the posters, and the logo.
- `assets/posters/`: the owner's posters, the source for every photo and claim.
- `legacy/`: earlier versions of the site.

## Changing a price

Edit the product in `src/data/catalog.js`. A tint with `price: null` shows "Ask the price".
