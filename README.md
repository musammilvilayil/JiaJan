# JiaJan

The shop site for JiaJan: herbal lip and cheek tints and herbal soaps, made by hand at home in Chelamattom, Perumbavoor. Visitors fill a basket and send the order as one WhatsApp message to 75588 88422. There is no online payment.

The page is one day in a Kerala courtyard (nadumuttam), seen from the veranda: morning with the five tints, afternoon with the herbal trio, monsoon with the charcoal soap, and evening with the story and address.

## Run it

```
npm install
npm run dev      # http://localhost:5190
npm run build    # static site in dist/
npm run lint
```

## Where things live

- `src/data/products.js`: every product, with only what the labels and posters print. A price or shelf life that is not printed is `null`, and the site shows "Ask" with a WhatsApp link.
- `src/data/site.js`: the WhatsApp number and the address.
- `src/chapters/`: the four parts of the day. `src/ui/`: the beam and pillars, the lid label, the basket, the plants and the rain.
- `public/img/`: product cutouts taken from the owner's posters (`jars/`, `soaps/`) and the logo (`brand/`). Each has a full-size and a `-sm` file.
- `assets/posters/`: the owner's 14 posters, the source for every photo and claim.
- `legacy/`: the page as it was before this redesign.

## Changing a price

Edit the product in `src/data/products.js`. Classic Red, Dusty Rose and Wild Ruby have `price: null` until JiaJan confirms their price; set a number and the site, the basket and the search-engine data all pick it up.
