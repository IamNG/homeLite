# Homelite website management guide

The private workbook is the website CMS: [Homelite Wholesale CMS](https://docs.google.com/spreadsheets/d/1AKDxRUbcyrtVkn5XKGWlVh8VnO3STrXgeRNIbJUMVJA/edit). The product-media folder is [Homelite Product Media](https://drive.google.com/drive/folders/1YS0lldIhqI7vCYwX51XxpeoWNh2Z5fs4).

## Edit a product

Open `Products`, change the editable cells, and keep `published` checked. Separate colours, features and gallery images with `|`. Enter specifications as `Label::Value|Label::Value`. Blank items are hidden automatically. Website data refreshes within about five minutes.

For verified search/product information, use the optional `sku`, `mpn`, `gtin` and `warranty` columns. Enter only manufacturer-confirmed values; blank values are not published as structured product attributes.

## Add a product

Duplicate a similar row, then replace its ID, slug, name, category, text, image and order. IDs and slugs must be unique; slugs use lowercase letters, numbers and hyphens. Check `published` only after all required fields are complete. An invalid row is ignored safely.

## Hide, feature or reorder

- Uncheck `published` to remove a product without deleting its data.
- Check `featured` to make it eligible for highlighted sections.
- Change `display_order` to reorder products.

## Replace an image

Upload the image to the private media folder, share it with the website service account, and paste its Google Drive link into the product `image` cell. Local `/products/...` paths remain valid for the initial catalogue images.

## Create a social campaign page

Add a row in `Campaigns`. Use a unique slug, add the headline, text and image, select `form_mode`, and check `active`. The page appears at `/wholesale/your-slug` without a code change. Put product slugs in `product_slugs`, separated with `|`.

Use ad links in this format:

`https://thehomelite.com/wholesale/your-slug?utm_source=instagram&utm_medium=paid_social&utm_campaign=campaign_name&utm_id=campaign_id&utm_content=creative_name`

## Update verified business information

Open `Settings` and update only facts that are confirmed by Speedex Batteries (India). The website reads these keys automatically:

- `youtubeUrl` and `linkedinUrl`: official public profile links. Blank links stay hidden.
- `establishedYear`: the verified business establishment year.
- `facilityDescription`: a concise, factual manufacturing/facility description.
- `certifications`: applicable, verified certifications separated with `|`.
- `serviceAreas`: only states, regions or territories genuinely served, separated with `|`.

Never enter estimated production capacity, unverified warranty, stock, MOQ, ratings, awards, certificates or delivery claims. Blank values are deliberately not shown on the public website.

## Manage leads

New submissions enter `Leads` with status `New`. Update status, owner, follow-up date, estimated value and notes. Do not rename or reorder system columns.
