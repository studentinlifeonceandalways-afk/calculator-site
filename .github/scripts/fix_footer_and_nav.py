import re, glob

def fix_footer(s):
    """Add Guides link to the Site column of the footer if missing."""
    footer_idx = s.find('<footer class="site-footer">')
    if footer_idx == -1:
        return s, False

    footer = s[footer_idx:]
    # Already has Guides in footer?
    if 'href="/guides.html"' in footer or "href='/guides.html'" in footer:
        return s, False

    # Find the Site column heading
    site_idx = footer.find('>Site</p>')
    if site_idx == -1:
        return s, False

    after_site = footer[site_idx:]
    home_idx = after_site.find('<a href="/"')
    if home_idx == -1:
        return s, False

    home_end = after_site.find('</a><br>', home_idx)
    if home_end == -1:
        return s, False
    home_end += len('</a><br>')

    new_after_site = (
        after_site[:home_end]
        + '\n            <a href="/guides.html" style="color:inherit;text-decoration:underline;">Guides</a><br>'
        + after_site[home_end:]
    )
    new_footer = footer[:site_idx] + new_after_site
    return s[:footer_idx] + new_footer, True

def fix_nav(s):
    """Add Guides button as the last item in the nav, styled as a button."""
    nav_open = s.find('<nav>')
    if nav_open == -1:
        return s, False
    nav_close = s.find('</nav>', nav_open)
    if nav_close == -1:
        return s, False

    nav_content = s[nav_open:nav_close]
    if 'guides.html' in nav_content:
        return s, False

    # Detect indentation of nav items
    after_nav_open = s[nav_open + len('<nav>'):nav_close]
    indent = '        '
    for line in after_nav_open.split('\n'):
        if line.strip():
            m = re.match(r'^(\s*)', line)
            if m:
                indent = m.group(1)
            break

    button = (
        f'\n{indent}<a href="/guides.html" '
        f'style="background:#1e40af; color:#ffffff; padding:0.35rem 0.85rem; '
        f'border-radius:6px; font-weight:600; text-decoration:none; '
        f'margin-left:0.75rem;">Guides</a>'
    )
    new_s = s[:nav_close] + button + '\n      ' + s[nav_close:]
    return new_s, True

total = 0
footer_fixed = 0
nav_fixed = 0

for path in sorted(glob.glob("**/*.html", recursive=True)):
    if 'node_modules' in path or '.git' in path:
        continue
    total += 1
    s = open(path, encoding="utf-8").read()
    s, ff = fix_footer(s)
    s, nf = fix_nav(s)
    if ff or nf:
        open(path, "w", encoding="utf-8").write(s)
    if ff:
        footer_fixed += 1
    if nf:
        nav_fixed += 1

print(f"Total files: {total}")
print(f"Footer fixed: {footer_fixed}   (expected 164)")
print(f"Nav fixed: {nav_fixed}   (expected 187)")