import os, glob
from bs4 import BeautifulSoup

MARKER = "<!-- related-descriptions:v2 -->"
OLD_MARKER = "<!-- related-descriptions:v1 -->"
SR_ONLY_STYLE = (
    "position:absolute;width:1px;height:1px;padding:0;margin:-1px;"
    "overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"
)

def process_file(path):
    s = open(path, encoding="utf-8").read()
    if MARKER in s:
        return 0
    if OLD_MARKER not in s:
        return 0

    soup = BeautifulSoup(s, "html.parser")
    related = soup.find(class_="related")
    if not related:
        return 0

    count = 0
    for li in related.find_all("li"):
        anchor = li.find("a")
        if not anchor or anchor.get("title"):
            continue

        desc_node = None
        desc_text = None
        for sib in list(anchor.next_siblings):
            if isinstance(sib, str):
                t = sib.strip()
                if t.startswith("\u2014") or t.startswith("—"):
                    desc_node = sib
                    desc_text = t[1:].strip()
                    break

        if not desc_node or not desc_text:
            continue

        desc_node.extract()
        anchor["title"] = desc_text

        span = soup.new_tag("span", style=SR_ONLY_STYLE)
        span.string = desc_text
        anchor.insert_after(span)

        count += 1

    if count > 0:
        s2 = str(soup)
        s2 = s2.replace(OLD_MARKER, MARKER)
        open(path, "w", encoding="utf-8").write(s2)

    return count

total = changed = enhanced = skipped = 0
for path in sorted(glob.glob("calculators/*.html")):
    total += 1
    s = open(path, encoding="utf-8").read()
    if MARKER in s:
        skipped += 1
        continue
    n = process_file(path)
    if n > 0:
        changed += 1
        enhanced += n

print(f"Processed: {total} files")
print(f"Changed:   {changed} files")
print(f"Links converted to hover: {enhanced}")
print(f"Skipped (already v2): {skipped}")