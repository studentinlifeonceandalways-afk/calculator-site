import re, glob

def fix_footer(s):
    """Add Guides link to footer Site column. Handles BS4 re-serialized HTML."""
    footer_idx = s.find('<footer class="site-footer">')
    if footer_idx == -1:
        return s, False

    footer = s[footer_idx:]

    # Already has Guides in footer? Skip.
    if re.search(r'href=["\']/guides\.html["\']', footer):
        return s, False

    # Find "Site" heading - matches <p>Site</p> or <p style="...">Site</p>
    site_match = re.search(r'>Site</p>', footer)
    if not site_match:
        return s, False

    # Find the first <a after Site heading - any anchor, any attribute order
    after_site = footer[site_match.end():]
    first_a = re.search(r'<a\s', after_site)
    if not first_a:
        return s, False

    # Absolute position of that anchor in the full string
    insert_pos = footer_idx + site_match.end() + first_a.start()

    # Find indentation on the line containing the anchor
    line_start = s.rfind('\n', 0, insert_pos) + 1
    indent = s[line_start:insert_pos]

    # Insert Guides line BEFORE the first anchor, with same indent
    guides_line = (
        f'<a href="/guides.html" '
        f'style="color:inherit;text-decoration:underline;">Guides</a><br>\n{indent}'
    )
    new_s = s[:insert_pos] + guides_line + s[insert_pos:]
    return new_s, True


def fix_nav(s):
    """Add Guides button as last item in nav. Idempotent."""
    nav_open = s.find('<nav>')
    if nav_open == -1:
        return s, False
    nav_close = s.find('</nav>', nav_open)
    if nav_close == -1:
        return s, False

    nav_content = s[nav_open:nav_close]
    if 'guides.html' in nav_content:
        return s, False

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
fixed_footer_files = []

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
        fixed_footer_files.append(path)
    if nf:
        nav_fixed += 1

print(f"Total files: {total}")
print(f"Footer fixed: {footer_fixed}   (expected 164)")
print(f"Nav fixed: {nav_fixed}   (expected 0 now - all already had button)")
print(f"Files that got Guides footer link:")
for f in fixed_footer_files[:20]:
    print(f"  {f}")
if len(fixed_footer_files) > 20:
    print(f"  ... and {len(fixed_footer_files) - 20} more")