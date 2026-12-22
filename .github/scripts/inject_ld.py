import re, json, os, glob, html

BASE = "https://hubcalculator.net/"

HUBS = {
    "finance":     ("Finance",                    "FinanceApplication"),
    "health":      ("Health",                     "HealthApplication"),
    "business":    ("Business",                   "BusinessApplication"),
    "realestate":  ("Real Estate",                "FinanceApplication"),
    "construction":("Construction",               "UtilitiesApplication"),
    "math":        ("Math",                       "EducationalApplication"),
    "date":        ("Date, Time & Productivity",  "UtilitiesApplication"),
    "converter":   ("Converter",                  "UtilitiesApplication"),
    "food":        ("Food",                       "LifestyleApplication"),
}

def unesc(s): return html.unescape(s).strip()
def read(p):
    with open(p, encoding="utf-8") as f: return f.read()
def write(p, s):
    with open(p, "w", encoding="utf-8") as f: f.write(s)
def has_ld(s): return 'application/ld+json' in s
def jld(d): return json.dumps(d, ensure_ascii=False, indent=2)

def indent_lines(s, n=2):
    pad = " " * n
    return "\n".join(pad + line if line else line for line in s.split("\n"))

def inject_ld(s, ld_json):
    block = '\n  <script type="application/ld+json">\n' + indent_lines(ld_json, 2) + '\n  </script>\n'
    return s.replace('</head>', block + '</head>', 1)

def ensure_canonical(s, url):
    if 'rel="canonical"' in s: return s
    tag = f'  <link rel="canonical" href="{url}" />\n'
    return s.replace('</head>', tag + '</head>', 1)

def inject_og(s, title_raw, desc_raw, url):
    if 'property="og:title"' in s: return s
    tags = (
        f'  <meta property="og:title" content="{title_raw}" />\n'
        f'  <meta property="og:description" content="{desc_raw}" />\n'
        f'  <meta property="og:type" content="website" />\n'
        f'  <meta property="og:url" content="{url}" />\n'
        f'  <meta name="twitter:card" content="summary" />\n'
        f'  <meta name="twitter:title" content="{title_raw}" />\n'
        f'  <meta name="twitter:description" content="{desc_raw}" />\n'
    )
    return s.replace('</head>', tags + '</head>', 1)

def parse_calc(s, path):
    h1 = re.search(r"<h1>(.*?)</h1>", s, re.S)
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s)
    canon = re.search(r'<link\s+rel="canonical"\s+href="([^"]*)"', s)
    if not h1: return None, None, None

    name = unesc(h1.group(1))
    description = unesc(desc.group(1)) if desc else ""
    url = canon.group(1) if canon else BASE + path.replace("\\", "/")

    cat_slug, cat_name = None, None
    bc = re.search(r'<div class="breadcrumb">(.*?)</div>', s, re.S)
    if bc:
        links = re.findall(r'<a href="\.\./(\w+)\.html">([^<]+)</a>', bc.group(1))
        if len(links) >= 2:
            cat_slug, cat_name = links[1][0], unesc(links[1][1])

    app_cat = HUBS.get(cat_slug, ("", "UtilitiesApplication"))[1] if cat_slug else "UtilitiesApplication"

    graph = [
        {
            "@type": "WebApplication",
            "@id": url + "#webapp",
            "name": name,
            "url": url,
            "description": description,
            "applicationCategory": app_cat,
            "operatingSystem": "Any",
            "browserRequirements": "Requires JavaScript",
            "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
            "isPartOf": {"@type": "WebSite", "name": "CalcHub", "url": BASE},
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE},
                {"@type": "ListItem", "position": 2, "name": cat_name or "Home",
                 "item": BASE + (cat_slug + ".html" if cat_slug else "")},
                {"@type": "ListItem", "position": 3, "name": name, "item": url},
            ],
        },
    ]

    faqs = re.findall(
        r'<div class="faq-item">\s*<h3>(.*?)</h3>\s*<p>(.*?)</p>\s*</div>', s, re.S
    )
    if faqs:
        graph.append({
            "@type": "FAQPage",
            "mainEntity": [
                {"@type": "Question", "name": unesc(q),
                 "acceptedAnswer": {"@type": "Answer", "text": unesc(a)}}
                for q, a in faqs
            ],
        })

    return jld({"@context": "https://schema.org", "@graph": graph}), url, description

def parse_hub(s, hub_slug):
    short_name, app_cat = HUBS[hub_slug]
    h1 = re.search(r"<h1>(.*?)</h1>", s, re.S)
    full_name = unesc(h1.group(1)) if h1 else short_name + " Calculators"
    canon = re.search(r'<link\s+rel="canonical"\s+href="([^"]*)"', s)
    url = canon.group(1) if canon else BASE + hub_slug + ".html"
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s)
    desc_text = unesc(desc.group(1)) if desc else ""

    cards = re.findall(r'<a class="card" href="([^"]+)">\s*<h2>(.*?)</h2>\s*<p>(.*?)</p>', s, re.S)
    items = []
    for i, (href, cname, cdesc) in enumerate(cards, 1):
        full_url = href if href.startswith("http") else BASE + href
        items.append({
            "@type": "ListItem", "position": i, "item": full_url,
            "name": unesc(cname), "description": unesc(cdesc),
        })

    graph = [
        {
            "@type": "CollectionPage",
            "@id": url + "#collection",
            "name": full_name,
            "url": url,
            "isPartOf": {"@type": "WebSite", "name": "CalcHub", "url": BASE},
            "mainEntity": {"@type": "ItemList", "itemListElement": items},
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE},
                {"@type": "ListItem", "position": 2, "name": short_name, "item": url},
            ],
        },
    ]
    return jld({"@context": "https://schema.org", "@graph": graph}), url, desc_text

def parse_home(s):
    canon = re.search(r'<link\s+rel="canonical"\s+href="([^"]*)"', s)
    url = canon.group(1) if canon else BASE
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s)
    desc_text = unesc(desc.group(1)) if desc else ""

    cards = re.findall(r'<a class="card" href="([^"]+)">\s*<h2>(.*?)</h2>\s*<p>(.*?)</p>', s, re.S)
    items = []
    for i, (href, cname, cdesc) in enumerate(cards, 1):
        full_url = href if href.startswith("http") else BASE + href
        items.append({
            "@type": "ListItem", "position": i, "item": full_url,
            "name": unesc(cname), "description": unesc(cdesc),
        })

    graph = [
        {
            "@type": "WebSite", "@id": BASE + "#website",
            "name": "CalcHub", "url": BASE,
            "description": "Free online calculators for finance, health, business, real estate, construction, math, date, converter, and food.",
            "publisher": {"@id": BASE + "#organization"},
        },
        {
            "@type": "Organization", "@id": BASE + "#organization",
            "name": "CalcHub", "url": BASE,
        },
        {
            "@type": "ItemList", "name": "Calculator categories",
            "itemListElement": items,
        },
    ]
    return jld({"@context": "https://schema.org", "@graph": graph}), url, desc_text

def parse_static(s, slug):
    canon = re.search(r'<link\s+rel="canonical"\s+href="([^"]*)"', s)
    url = canon.group(1) if canon else BASE + slug + ".html"
    h1 = re.search(r"<h1>(.*?)</h1>", s, re.S)
    name = unesc(h1.group(1)) if h1 else slug
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]*)"', s)
    desc_text = unesc(desc.group(1)) if desc else ""

    graph = [
        {
            "@type": "WebPage", "@id": url, "name": name, "url": url,
            "isPartOf": {"@type": "WebSite", "name": "CalcHub", "url": BASE},
        },
        {
            "@type": "BreadcrumbList",
            "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE},
                {"@type": "ListItem", "position": 2, "name": name, "item": url},
            ],
        },
    ]
    return jld({"@context": "https://schema.org", "@graph": graph}), url, desc_text

def title_raw(s):
    m = re.search(r"<title>(.*?)</title>", s, re.S)
    return m.group(1) if m else ""

total = updated = skipped = 0

for f in sorted(glob.glob("calculators/*.html")):
    total += 1
    s = read(f)
    if has_ld(s): skipped += 1; continue
    ld, url, desc = parse_calc(s, f)
    if ld is None:
        print("SKIP (no h1):", f); continue
    s2 = ensure_canonical(s, url)
    s2 = inject_og(s2, title_raw(s2), desc, url)
    s2 = inject_ld(s2, ld)
    write(f, s2); updated += 1

for slug in HUBS.keys():
    f = slug + ".html"
    total += 1
    if not os.path.exists(f):
        print("MISSING:", f); continue
    s = read(f)
    if has_ld(s): skipped += 1; continue
    ld, url, desc = parse_hub(s, slug)
    s2 = ensure_canonical(s, url)
    s2 = inject_og(s2, title_raw(s2), desc, url)
    s2 = inject_ld(s2, ld)
    write(f, s2); updated += 1

total += 1
s = read("index.html")
if has_ld(s): skipped += 1
else:
    ld, url, desc = parse_home(s)
    s2 = ensure_canonical(s, url)
    s2 = inject_og(s2, title_raw(s2), desc, url)
    s2 = inject_ld(s2, ld)
    write("index.html", s2); updated += 1

for slug in ["about", "privacy"]:
    f = slug + ".html"
    total += 1
    if not os.path.exists(f):
        print("MISSING:", f); continue
    s = read(f)
    if has_ld(s): skipped += 1; continue
    ld, url, desc = parse_static(s, slug)
    s2 = ensure_canonical(s, url)
    s2 = inject_og(s2, title_raw(s2), desc, url)
    s2 = inject_ld(s2, ld)
    write(f, s2); updated += 1

print(f"Total: {total}, Updated: {updated}, Skipped (already had JSON-LD): {skipped}")