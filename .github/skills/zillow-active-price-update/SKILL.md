---
name: zillow-active-price-update
description: Update active and sold house sale prices in src/app/data/houses.ts from Zillow listings for the Regency at Avenir streets in Palm Beach Gardens, Florida 33412.
---

# Zillow Active and Sold Listing Price Update

Use this skill when Zillow for-sale or sold prices in `src/app/data/houses.ts` need to be refreshed.

## Scope

- Search only Palm Beach Gardens, Florida 33412.
- Use only houses on Regency Way, Timber Creek Way, Riverstone Way, Hammock Way, Driftwood Way, Arbordale Way, and Seagrass Way.
- Include only listings that Zillow identifies as for sale or sold.
- Exclude rentals, foreclosures, land parcels, new-construction plans, estimate-only pages, and off-market listings.
- Edit only `src/app/data/houses.ts`.
- Do not change `zpid`, status flags, house records, or service/component code.

## Workflow

1. Read the current status markers and addresses in `src/app/service/house-service.ts`.
2. Find the matching record in `src/app/data/houses.ts` by exact `streetNumber` and `streetName`.
3. Search Zillow for the complete address and the exact house listing. Use Zillow's exact redirect result only after confirming the displayed street number and street name.
4. Accept the Zillow listing price only when:
   - the address exactly matches,
   - the listing is in Palm Beach Gardens, FL 33412,
   - Zillow currently marks it for sale or sold, and
   - the result is a house rather than a rental or land listing.
5. Update `salePrice` to a numeric string without commas or dollar signs, for example `985000`.
6. For a currently for-sale listing, preserve or update only the `salePrice` field.
7. For a sold listing:
   - verify Zillow shows the exact address with `Sold` status,
   - prefer the Zillow final sale price,
   - prefer the Zillow recorded sold date,
   - do not use Zestimate, rent Zestimate, county-assessed value, or current estimated value,
   - use the final sale amount shown in the sold listing or price history,
   - use the matching sold-date value shown in the sold listing or price history,
   - if the final sale amount or sold date is unavailable or differs from the exact house, leave the corresponding existing value unchanged.
   - extract the sold price and sold date from the same exact-listing verification pass; do not pair a result from a different house or a different sale event.
8. Leave unmatched, unverified, rental, and off-market records unchanged.
9. Process active listings and sold listings as separate passes. Do not copy active-listing prices into sold records or sold prices into active records.
10. For a known sold address and sale amount supplied directly by the user, verify it against the exact Zillow listing before editing.

## Sold Listing Rules

- The address must match an exact sold record in `src/app/data/houses.ts`.
- Zillow may show an adjacent or wrong house after an address redirect. Confirm the street number and street name on the Zillow result.
- `isSold === '1'` in `house-service.ts` identifies the app's sold set.
- Update `salePrice` and `saleDate` for verified Zillow sold records.
- Do not replace `originalSalePrice`.
- Format `saleDate` in the existing house-array format, for example `4/11/24`.
- Search first for the exact Zillow address URL or listing redirect, then verify the displayed address and `Sold` status.
- Read the exact sale-date and sale-price pair from Zillow's sold-listing summary or matching price-history row.
- Confirm an exact sold date by matching the displayed `Sold` event or price-history row to the exact address and final sale amount. A visible date or "sold" label elsewhere on the page is not sufficient if it belongs to a different event or address.
- If the exact page does not expose the date in rendered text, inspect Zillow's accessible page data or listing payload for the matching sale event. Do not infer the date from relative text or unrelated estimate data.
- When a user provides a candidate date, verify it against that exact sale event before updating `saleDate`.
- If Zillow supplies a complete exact date such as `12/24/26`, update `saleDate` to that value; do not infer it from relative text.
- If Zillow supplies only a relative label such as "sold 1 week ago", leave `saleDate` unchanged unless the exact date is shown elsewhere on the verified listing or price history.
- If a returned listing page is blocked or rate-limited, leave both fields unchanged rather than substituting county, estimate, or unrelated MLS data.
- Preserve county sale prices for rows that have no verified Zillow sold result.
- Do not update a sale date unless Zillow exposes the matching date in the listing or price history.
- Treat relative text such as "sold 1 week ago", "sold 2 days ago", or "sold yesterday" as an incomplete date, not a verified calendar date.
- Do not calculate an exact sale date from relative Zillow text alone. Leave `saleDate` unchanged unless an exact date is shown in the listing or matching price history.
- If a user supplies an exact sale date, use it only after the exact address and sold status are verified.
- If a listing is rate-limited or unavailable, leave both the price and date unchanged and continue only with addresses that can be verified independently.

## Validation

- Confirm the address, community, ZIP code, listing status, and property type.
- Search the house array for the exact street number and name before editing.
- Run `npm run build`.
- Restore generated changes under `public/` after the build.
- Remove only build outputs created during validation that are not tracked by Git.
- Confirm the final source diff is limited to `src/app/data/houses.ts` for a data-update-only task.
- Do not edit or remove `.gitignore`.
