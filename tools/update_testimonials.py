"""Rewrite the homepage testimonials from reviews/reviews.json.
Shows reviews with "show_on_site": true, newest first (max 6). If none, the page is left unchanged."""
import json, html, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
reviews = [r for r in json.loads((root/'reviews/reviews.json').read_text()) if r.get('show_on_site')]
reviews.sort(key=lambda r: r.get('date',''), reverse=True)
reviews = reviews[:6]
if not reviews:
    print('no site-approved reviews; homepage unchanged'); raise SystemExit
idx = root/'site/index.html'; s = idx.read_text()
cards = ''.join(f'''      <div class="quote">
        <blockquote>{html.escape(r["text"])}</blockquote>
        <cite>{html.escape(r["name"])}<span>{"★"*int(r.get("rating",5))} · {html.escape(r.get("brokerage") or ("Google review" if r.get("source")=="google" else "Verified client"))}</span></cite>
      </div>
''' for r in reviews)
new, n = re.subn(r'(<!-- TESTIMONIALS:START -->\n).*?(\s*<!-- TESTIMONIALS:END -->)', lambda m: m.group(1)+cards.rstrip('\n')+m.group(2), s, flags=re.S)
assert n == 1, 'testimonial markers not found'
idx.write_text(new); print(f'homepage now shows {len(reviews)} review(s)')
