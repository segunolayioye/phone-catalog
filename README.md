# Device inventory

A Vue 3 catalogue that reads device records from a public demo REST API. Each device can have different specifications. The list shows common fields, while the detail page renders the properties returned for that device.

[Browse the live inventory](https://phone-catalog-one.vercel.app/)

## Explore the catalogue

Open the inventory and choose **View Details** on two different devices. Compare their specification lists. A device without extra fields shows an empty state.

| Screen | Route | Request |
| --- | --- | --- |
| [Inventory](src/views/products.vue) | `/` | GET all devices, DELETE after confirmation |
| [Device details](src/views/productsdetails.vue) | `/product/:id` | GET one device |
| [New device](src/views/addproduct.vue) | `/add-product` | POST a device |
| [Edit device](src/views/editproduct.vue) | `/edit-product/:id` | GET, then PUT the edited record |

The app sends requests to `https://api.restful-api.dev/objects`. Use fictional data and only edit or delete test records you created. The external service controls availability, write permissions and how long records remain accessible.

## Run locally

Use Node.js 24 and npm.

```sh
git clone https://github.com/segunolayioye/phone-catalog.git
cd phone-catalog
npm ci
npm run dev
```

Open the local URL that Vite prints. To check the production build, run `npm run build` followed by `npm run preview`.

The [router](src/router/index.js) uses browser history. A static host needs to serve `index.html` for direct visits to device URLs.
