import re, glob
from bs4 import BeautifulSoup

def count_contextual(path):
    s = open(path, encoding="utf-8").read()
    soup = BeautifulSoup(s, 'html.parser')
    section = soup.find('section', class_='calc-page')
    if not section:
        return 0, []
    related = section.find('div', class_='related')

    # Anchors inside calc-page but BEFORE the related block = contextual.
    if related:
        anchors = [a for a in section.find_all('a') if a.find_parent('div', class_='related') is None]
    else:
        anchors = section.find_all('a')

    targets = []
    for a in anchors:
        href = a.get('href', '')
        if href.endswith('.html') and not href.startswith('http'):
            targets.append(href.replace('.html', ''))
    return len(targets), targets

files = sorted(glob.glob('calculators/*.html'))
total_links = 0
zero_pages = []
pages_with_links = 0

for f in files:
    n, targets = count_contextual(f)
    total_links += n
    if n == 0:
        zero_pages.append((f, len(targets)))
    else:
        pages_with_links += 1

print(f"Total contextual links: {total_links}")
print(f"Pages with >=1 contextual link: {pages_with_links} / {len(files)}")
print(f"Average per page: {total_links / len(files):.2f}")
print()
print(f"Pages with 0 contextual links ({len(zero_pages)}):")
for f, _ in zero_pages:
    print(f"  {f}")
print()
print("Marker status across all files:")
v2 = v1 = none = 0
for f in files:
    s = open(f, encoding="utf-8").read()
    if "<!-- internal-links-auto:v2 -->" in s: v2 += 1
    elif "<!-- internal-links-auto -->" in s: v1 += 1
    else: none += 1
print(f"  v2 marker (had v1 + new v2 link): {v2}")
print(f"  v1 marker only (v1 links, no new v2): {v1}")
print(f"  no marker (never got a link): {none}")