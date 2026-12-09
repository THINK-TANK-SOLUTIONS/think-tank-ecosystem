"""Render the Foundry Finn editorial guide collection and keyword map."""

import argparse
import html
import re
from dataclasses import dataclass, field
from pathlib import Path
from xml.etree.ElementTree import Element, ElementTree, SubElement

SITE = "https://thinktanksolutionsai.cloud"
HOME = "/finn/"
GUIDES = HOME + "guides/"
ENGINE = "https://foundry-finn.vercel.app"
SOURCE = Path(__file__).resolve().parents[1] / "content/finn-business-guides.txt"
MEDIA = "/finn-media/"
PHOTOS = {
    "cleaning-property": "guide-service",
    "outdoor-seasonal": "storefront-1080",
    "mobile-services": "guide-service",
    "pets-household": "guide-service",
    "creative-events": "guide-craft",
    "business-support": "guide-client",
    "lessons-learning": "guide-client",
    "making-repair": "guide-craft",
    "food-hospitality": "storefront-1080",
    "local-growth-web": "guide-client",
}


@dataclass(frozen=True)
class Guide:
    service: str
    keyword: str
    customer: str
    pilot: str
    price: str

    @property
    def slug(self):
        return re.sub(r"[^a-z0-9]+", "-", self.service.lower()).strip("-")


@dataclass
class Section:
    label: str
    slug: str
    summary: str
    guides: list[Guide] = field(default_factory=list)

    def url(self, guide):
        return f"{GUIDES}{self.slug}/{guide.slug}/"


def source():
    sections = []
    for row in SOURCE.read_text().splitlines():
        if not row.strip() or row.startswith("#"):
            continue
        if row.startswith("@"):
            sections.append(Section(*row[1:].split("|")))
        else:
            sections[-1].guides.append(Guide(*row.split("|")))
    guides = [guide for section in sections for guide in section.guides]
    paths = {section.url(guide) for section in sections for guide in section.guides}
    if len(guide_keys := {guide.keyword for guide in guides}) != 100 or len(paths) != 100 or len(guides) != 100:
        raise ValueError(f"Expected 100 unique guides, keywords and URLs. Found {len(guides)}, {len(guide_keys)} and {len(paths)}.")
    if any(not section.guides or section.slug not in PHOTOS for section in sections):
        raise ValueError("Every section needs guides and a photo.")
    return sections


def esc(value):
    return html.escape(value, quote=True)


def mark():
    return """<span class="ff-lockup">
      <span class="ff-monogram" aria-hidden="true"><span>F</span><span>F</span></span>
      <span class="ff-wordmark">Foundry Finn</span>
    </span>"""


def page(title, description, path, photo, content, calculator=False):
    canonical = SITE + path
    image = SITE + MEDIA + photo + ".webp"
    script = f'<script src="{MEDIA}guide-pricing.js" defer></script>' if calculator else ""
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#faf6ed">
<title>{esc(title)} | Foundry Finn</title>
<meta name="description" content="{esc(description)}">
<link rel="canonical" href="{canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{image}">
<link rel="stylesheet" href="{MEDIA}finn.css">
<link rel="stylesheet" href="{MEDIA}guide.css">
{script}</head>
<body class="fg-body"><div class="ff">
<a class="ff-skip" href="#main-finn">Skip to content</a>
<header class="ff-header"><div class="ff-container ff-nav">
<a href="{HOME}" aria-label="Foundry Finn home">{mark()}</a>
<nav aria-label="Foundry Finn">
<a href="{GUIDES}">Business guides</a><a href="{ENGINE}/plans/sample">Sample report</a>
</nav>
<a class="ff-button ff-button-outline ff-nav-cta" href="{ENGINE}/finn/app">Start free <span aria-hidden="true">↗</span></a>
</div></header>
<main id="main-finn">{content}</main>
<footer class="ff-container ff-footer">
<a href="{HOME}" aria-label="Foundry Finn home">{mark()}</a>
<a href="{GUIDES}">All business guides</a>
<a href="https://thinktanksolutionsai.cloud/">Think Tank Solutions AI <span aria-hidden="true">↗</span></a>
</footer></div></body></html>
"""


def hero(kicker, title, intro, photo, action_label, action):
    return f"""<section class="ff-hero fg-hero" aria-labelledby="guide-title">
<picture class="ff-hero-image"><img src="{MEDIA}{photo}.webp" width="1200" height="800" alt="" fetchpriority="high"></picture>
<div class="ff-hero-wash" aria-hidden="true"></div><div class="ff-hero-type" aria-hidden="true">FINN</div>
<div class="ff-orbit" aria-hidden="true"><span></span><span></span></div>
<div class="ff-container ff-hero-content"><div class="ff-hero-copy">
<p class="ff-eyebrow"><span></span>{esc(kicker)}</p>
<h1 id="guide-title">{esc(title)}</h1>
<p class="ff-lede">{esc(intro)}</p>
<div class="ff-actions"><a class="ff-button ff-button-primary" href="{action}">{action_label} <span aria-hidden="true">↓</span></a></div>
</div></div></section>"""


def planning_prompt(guide):
    return f"""<aside class="fg-price" id="price-floor" aria-labelledby="price-title">
<p class="ff-eyebrow"><span></span> Price one job</p>
<h2 id="price-title">Know your price floor.</h2>
<p>{esc(guide.price)}</p>
<form id="guide-pricing" hidden>
<div class="fg-inputs">
<label>Total hours<input id="hours" name="hours" type="number" min="0.25" max="10000" step="any" inputmode="decimal" required placeholder="2"></label>
<label>Pay per hour ($)<input id="rate" name="rate" type="number" min="0" max="10000" step="any" inputmode="decimal" required placeholder="30"></label>
<label>Other costs ($)<input id="costs" name="costs" type="number" min="0" max="1000000" step="any" inputmode="decimal" required placeholder="20"></label>
<label>Target margin (%)<input id="margin" name="margin" type="number" min="0" max="95" step="any" inputmode="decimal" required placeholder="25"></label>
</div>
<p class="fg-help">Include travel time, materials, and a share of overhead. Add a fixed payment fee to costs if applicable.</p>
<button class="ff-button ff-button-primary" type="submit">Calculate price floor</button>
</form>
<output id="guide-price-result" for="hours rate costs margin" aria-live="polite"></output>
<details class="fg-formula"><summary>How the estimate works</summary>
<p>Add your pay for all hours to other costs, then divide by 1 minus your target margin as a decimal. For example, $80 in costs with a 25% margin needs at least $106.67 before sales tax and percentage-based payment fees.</p></details>
</aside>"""


def guide_page(section, guide):
    path = section.url(guide)
    photo = PHOTOS[section.slug]
    title = guide.keyword[:1].upper() + guide.keyword[1:]
    related = [entry for entry in section.guides if entry != guide]
    start = section.guides.index(guide) % (len(related) - 2)
    links = "".join(f'<li><a class="ff-text-link" href="{section.url(entry)}">{esc(entry.service)} <span aria-hidden="true">↗</span></a></li>' for entry in related[start:start + 3])
    content = hero(section.label, title, f"For a first {guide.service.lower()} offer, start with one customer type, one clear job, and a price you can deliver.", photo, "Plan the first offer", "#first-offer")
    content += f"""<div class="ff-container fg-breadcrumb"><a href="{GUIDES}">Business guides</a>
<span aria-hidden="true">/</span><a href="{GUIDES}#{section.slug}">{esc(section.label)}</a></div>
<section class="ff-container fg-work" id="first-offer" aria-label="First offer and pricing">
<div class="fg-work-copy">
<p class="ff-eyebrow"><span></span> A first offer you can test</p>
<h2>Who to speak with first.</h2><p>{esc(guide.customer)}</p>
<h3>What to put in the offer.</h3><p>{esc(guide.pilot)}</p>
<h3>What to check before expanding.</h3><p>Compare three providers in the area you can actually serve. Write down what each includes, how a customer books, and what is left out. After the pilot, compare the time and cost you quoted with what the job took before adding another service.</p>
</div>{planning_prompt(guide)}</section>
<section class="ff-field fg-next"><div class="ff-container ff-field-inner">
<div><p class="ff-eyebrow"><span></span> Your local blueprint</p><h2>Put your ZIP code <em>to work.</em></h2></div>
<div><p>Use {esc(guide.service.lower())} as your starting service. Finn researches local competitors, develops offer tiers, and builds a 14-day launch schedule from your budget.</p>
<a class="ff-button ff-button-light" href="{ENGINE}/finn/app">Build my free plan <span aria-hidden="true">→</span></a>
<a class="ff-text-link" href="{ENGINE}/plans/sample">See the sample <span aria-hidden="true">↗</span></a></div>
</div></section>
<nav class="ff-container fg-related" aria-label="Related business guides"><h2>Related guides</h2><ul>{links}</ul></nav>"""
    description = f"Learn {guide.keyword}. Find a first customer, test a clear offer, and calculate a starting price for {guide.service.lower()}."
    return page(title, description, path, photo, content, calculator=True)


def directory(sections):
    categories = "".join(f'<a href="#{section.slug}">{esc(section.label)}</a>' for section in sections)
    catalog = ""
    for section in sections:
        guides = "".join(f'<li><a href="{section.url(guide)}">{esc(guide.service)} <span aria-hidden="true">↗</span></a></li>' for guide in section.guides)
        catalog += f"""<section id="{section.slug}" class="fg-category">
<h2>{esc(section.label)}</h2><p>{esc(section.summary)}</p><ul>{guides}</ul></section>"""
    content = hero("Foundry Finn business guides", "Find the business you can start here.", "Explore guides for 100 local services. Each gives you a first offer to test and a calculator for the price you need to charge.", "founder-1536", "Browse the guides", "#browse")
    content += f"""<div class="ff-container fg-catalog" id="browse"><nav class="fg-catalog-nav" aria-label="Guide categories">{categories}</nav>
{catalog}<a class="ff-text-link" href="{GUIDES}sitemap.xml">Guide sitemap <span aria-hidden="true">↗</span></a></div>"""
    return page("100 local business startup guides", "Explore 100 local-service startup guides. Find a first offer, calculate a price floor, and build a plan for your U.S. ZIP code.", GUIDES, "founder-1536", content)


def save_html(root, path, markup):
    target = root / path.lstrip("/") / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(markup)


def keyword_map(sections, target):
    records = "".join(
        f'<tr><td>{esc(section.label)}</td><th scope="row"><a href="{SITE}{section.url(guide)}">{esc(guide.service)}</a></th><td>{esc(guide.keyword)}</td><td>{esc(guide.service.lower())} startup costs</td></tr>'
        for section in sections for guide in section.guides
    )
    target.write_text(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Foundry Finn Microsite Keyword Map</title>
<style>
*{{box-sizing:border-box}}body{{margin:0;color:#14253d;background:#faf6ed;font:1rem/1.6 system-ui,sans-serif}}main{{max-width:78rem;margin:auto;padding:clamp(1rem,5vw,4rem)}}h1{{font:400 clamp(2.4rem,6vw,4.6rem)/1.02 Georgia,serif;color:#14253d;margin:0}}header{{border-bottom:1px solid #c5ad85;padding-bottom:1.2rem;margin-bottom:1.6rem}}header p{{max-width:51rem}}a{{color:#493070;text-underline-offset:.2em}}.table{{overflow:auto}}table{{width:100%;border-collapse:collapse;background:#fffcf5}}th,td{{text-align:left;vertical-align:top;padding:.55rem .7rem;border-bottom:1px solid #d8cbb6}}thead th{{background:#14253d;color:#fffcf5}}tbody tr:nth-child(even){{background:#f3e9f3}}th[scope=row]{{min-width:10rem}}td:first-child{{min-width:10rem}}
</style></head><body><main>
<header><h1>Foundry Finn microsite keyword map</h1>
<p>100 local-service guides across ten categories. Each page has one primary planning phrase and one secondary startup-cost phrase. These are editorial search targets. The map contains no volume or ranking estimates.</p>
<p><a href="{SITE}{HOME}">Flagship</a> · <a href="{SITE}{GUIDES}">Guide directory</a> · <a href="{SITE}{GUIDES}sitemap.xml">XML sitemap</a></p></header>
<div class="table"><table><thead><tr><th scope="col">Category</th><th scope="col">Live guide</th><th scope="col">Primary search phrase</th><th scope="col">Secondary search phrase</th></tr></thead><tbody>{records}</tbody></table></div>
</main></body></html>""")


def build(output, map_file):
    sections = source()
    save_html(output, GUIDES, directory(sections))
    urlset = Element("urlset", {"xmlns": "http://www.sitemaps.org/schemas/sitemap/0.9"})

    def add_url(url):
        SubElement(SubElement(urlset, "url"), "loc").text = SITE + url

    add_url(GUIDES)
    for section in sections:
        for guide in section.guides:
            path = section.url(guide)
            save_html(output, path, guide_page(section, guide))
            add_url(path)
    ElementTree(urlset).write(output / GUIDES.lstrip("/") / "sitemap.xml", encoding="utf-8", xml_declaration=True)
    if map_file:
        keyword_map(sections, map_file)
    print("Rendered 100 guides, a directory, and a guide sitemap")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--keyword-map", type=Path)
    args = parser.parse_args()
    build(args.output, args.keyword_map)
