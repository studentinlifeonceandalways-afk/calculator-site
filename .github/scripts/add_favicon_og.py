import re, glob

FAVICON = '  <link rel="icon" type="image/svg+xml" href="https://hubcalculator.net/favicon.svg" />\n'
OG_IMAGE = '  <meta property="og:image" content="https://hubcalculator.net/og-image.svg" />\n'
OG_IMAGE_ALT = '  <meta property="og:image:alt" content="CalcHub — 151 free online calculators" />\n'
OG_IMAGE_W = '  <meta property="og:image:width" content="1200" />\n'
OG_IMAGE_H = '  <meta property="og:image:height" content="630" />\n'
TWITTER_IMAGE = '  <meta name="twitter:image" content="https://hubcalculator.net/og-image.svg" />\n'
TWITTER_CARD_LARGE = '  <meta name="twitter:card" content="summary_large_image" />\n'

def inject(path):
    s = open(path, encoding="utf-8").read()
    changed = False

    if 'rel="icon"' not in s and 'rel="shortcut icon"' not in s:
        s = s.replace('</head>', FAVICON + '</head>', 1)
        changed = True

    # Upgrade twitter:card summary -> summary_large_image (idempotent)
    if 'summary_large_image' not in s:
        if '<meta name="twitter:card" content="summary" />' in s:
            s = s.replace(
                '<meta name="twitter:card" content="summary" />',
                TWITTER_CARD_LARGE.strip()
            )
            changed = True

    if 'og:image"' not in s and "og:image'" not in s:
        # Insert after og:url (or og:type) if present, else before </head>
        m = re.search(r'(<meta property="og:(?:url|type)" content="[^"]*" />)', s)
        block = OG_IMAGE + OG_IMAGE_ALT + OG_IMAGE_W + OG_IMAGE_H
        if m:
            s = s[:m.end()] + '\n' + block + s[m.end():]
        else:
            s = s.replace('</head>', block + '</head>', 1)
        changed = True

    if 'twitter:image' not in s:
        s = s.replace('</head>', TWITTER_IMAGE + '</head>', 1)
        changed = True

    if changed:
        open(path, "w", encoding="utf-8").write(s)
    return changed

total = changed_count = 0
for path in sorted(glob.glob("**/*.html", recursive=True)):
    total += 1
    if inject(path):
        changed_count += 1

print(f"Processed: {total} files")
print(f"Changed:   {changed_count} files")