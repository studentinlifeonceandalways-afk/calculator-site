import os, glob
from bs4 import BeautifulSoup

MARKER = "<!-- related-descriptions:v1 -->"
MAX_DESC_LEN = 200

def load_descriptions():
    """Read meta descriptions from every calculator page."""
    descs = {}
    for path in glob.glob("calculators/*.html"):
        slug = os.path.basename(path).replace(".html", "")
        try:
            soup = BeautifulSoup(open(path, encoding="utf-8").read(), "html.parser")
            meta = soup.find("meta", attrs={"name": "description"})
            if meta and meta.get("content"):
                descs[slug] = meta.get("content").strip()
        except Exception as e:
            print(f"WARN could not read {path}: {e}")
    return descs

def truncate(desc, maxlen=MAX_DESC_LEN):
    desc = desc.strip()
    if len(desc) <= maxlen:
        return desc
    cut = desc[:maxlen]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    return cut.rstrip(".,;:!? ") + "…"

def has_description_after(anchor):
    """True if anchor already has non-whitespace text after it."""
    for sib in anchor.next_siblings:
        if isinstance(sib, str) and sib.strip():
            return True
    return False

def extract_slug(href):
    """Extract calculator slug from href like 'x.html', '../x.html', 'calculators/x.html'."""
    slug = href
    for prefix in ("../calculators/", "calculators/", "../"):
        if slug.startswith(prefix):
            slug = slug[len(prefix):]
            break
    if slug.endswith(".html"):
        slug = slug[:-5]
    return slug

print("Loading meta descriptions…")
descriptions = load_descriptions()
print(f"Loaded {len(descriptions)} descriptions")

total = 0
changed = 0
links_enhanced = 0
skipped_marker = 0
no_related_block = []

for path in sorted(glob.glob("calculators/*.html")):
    total += 1
    s = open(path, encoding="utf-8").read()
    if MARKER in s:
        skipped_marker += 1
        continue

    current_slug = os.path.basename(path).replace(".html", "")
    soup = BeautifulSoup(s, "html.parser")

    related = soup.find(class_="related")
    if not related:
        no_related_block.append(os.path.basename(path))
        continue

    modified = False

    for li in related.find_all("li"):
        anchor = li.find("a")
        if not anchor:
            continue
        href = anchor.get("href", "")
        if not href or not href.endswith(".html"):
            continue

        slug = extract_slug(href)
        if not slug or slug == current_slug:
            continue
        if slug not in descriptions:
            continue
        if has_description_after(anchor):
            continue

        desc = truncate(descriptions[slug])
        if not desc:
            continue

        # Insert as plain text after the anchor — BS4 escapes &, <, > on serialize.
        anchor.insert_after(" \u2014 " + desc)
        modified = True
        links_enhanced += 1

    if modified:
        html_out = str(soup)
        if MARKER not in html_out:
            html_out = html_out.replace("</body>", "  " + MARKER + "\n</body>", 1)
        open(path, "w", encoding="utf-8").write(html_out)
        changed += 1

print()
print(f"Processed: {total} files")
print(f"Changed:   {changed} files")
print(f"Links enhanced: {links_enhanced}")
print(f"Skipped (already had marker): {skipped_marker}")
if no_related_block:
    print(f"No related block: {len(no_related_block)}")
    for f in no_related_block:
        print(f"  {f}")