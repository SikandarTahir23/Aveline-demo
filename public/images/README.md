# Product & editorial imagery

Licensed stock fashion photography goes here (spec §9, §13 item 2). Each product
in `lib/products.ts` references `imageIds` (min 2 per product for hover-swap), which
map to files in this directory — e.g. `pr1-a.jpg`, `pr1-b.jpg`.

During the build, neutral placeholders stand in (plan §4.3) so layout and motion are
fully real; real licensed photos can be dropped in later without code changes. A
one-line stock-photo credit/disclosure is included in the footer/about copy per §9.

## Reviews imagery (§6.4)

The Reviews modal's customer-photo grid uses `review-1.jpg … review-6.jpg`
(referenced by `photoId` in `lib/reviews.ts`, listed in `lib/images.ts` as
`REVIEW_PHOTO_IDS`). These are seeded from product placeholders for now; drop
licensed customer/lifestyle photography in under the same filenames to replace
them, no code change needed — same convention as product imagery above.
