# Reviews pipeline

- `reviews.json` holds every review we're allowed to share:
  `{"id", "name" (First L.), "brokerage", "rating", "text", "source": "site"|"google", "date": "YYYY-MM-DD", "show_on_site": true|false, "netlify_submission_id"?}`
- Only add reviews where the client allowed sharing (site form: `permission_to_share=yes`; Google reviews: public, owner's choice).
- `show_on_site` is true for 4–5 star reviews.
- `node tools/review_card.js` makes a 1080x1350 Instagram graphic per review in `reviews/cards/`.
- `python3 tools/update_testimonials.py` puts the newest 6 site-approved reviews in the homepage "Kind Words" section (between the TESTIMONIALS markers). The section is left unchanged until there is at least one approved review.
- Then commit, push and deploy `site/` to Netlify.
