# Veyra Meridian N9 · Box Edition

[View the live page](https://sheephack.github.io/pp-veyra-n9-box/)

A responsive product page for a fictional boxed processor. Scroll from the motherboard close-up to a technical specification panel, compare the two core types, and explore the platform features.

## Portfolio adaptation

I implemented the original page from a supplied visual design, including the responsive layout, artwork integration, scroll-triggered animations, and accordion. For this portfolio edition, I changed the branding, imagery, copy, and product details to keep the original client and product unnamed. The specifications are illustrative.

## Page behavior

The specification panel pairs a floating processor with clock speeds, power, memory, and expansion details. The artwork changes with the viewport and display density. The final accordion expands the product disclosures.

## Run locally

The ready-to-serve site is in `docs/`. From the repository root, start a local server and open [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Rebuild the styles and scripts

With Node.js 24 and npm installed, run the following commands from the repository root.

```sh
npm ci
npm run build
```

Sass compiles `src/style.scss` and Webpack bundles `src/index.js`. Edit the markup in `docs/index.html` and the responsive artwork in `docs/assets/images/`. GitHub Pages serves `/docs` on `main`. Commit the generated CSS and JavaScript with any source changes.
