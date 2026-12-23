import re, os, glob

MARKER = "<!-- calculator-guide-links:v1 -->"

CALC_TO_GUIDES = {
    # Finance
    "mortgage": ["how-to-calculate-mortgage-payment", "rent-vs-buy"],
    "mortgage-affordability": ["how-to-calculate-mortgage-payment", "debt-to-income-ratio-for-mortgage", "rent-vs-buy"],
    "down-payment": ["how-to-calculate-mortgage-payment", "rent-vs-buy"],
    "refinance-breakeven": ["how-to-calculate-mortgage-payment"],
    "personal-loan": ["debt-snowball-vs-avalanche"],
    "credit-card-payoff": ["debt-snowball-vs-avalanche"],
    "debt-snowball": ["debt-snowball-vs-avalanche"],
    "debt-avalanche": ["debt-snowball-vs-avalanche"],
    "compound-interest": ["how-much-emergency-fund", "401k-vs-roth-ira"],
    "savings-goal": ["how-much-emergency-fund"],
    "emergency-fund": ["how-much-emergency-fund"],
    "retirement-savings": ["401k-vs-roth-ira"],
    "401k": ["401k-vs-roth-ira"],
    "roth-vs-traditional-ira": ["401k-vs-roth-ira"],
    "hourly-to-salary": ["how-is-overtime-pay-calculated"],
    "salary-to-hourly": ["how-is-overtime-pay-calculated"],
    "paycheck": ["debt-to-income-ratio-for-mortgage", "how-is-overtime-pay-calculated"],
    "overtime-pay": ["how-is-overtime-pay-calculated"],
    "freelance-rate": ["how-to-price-freelance-work"],
    "budget": ["debt-to-income-ratio-for-mortgage", "how-much-emergency-fund"],
    "sales-tax": ["vat-vs-gst"],
    "income-tax": ["debt-to-income-ratio-for-mortgage", "vat-vs-gst"],
    # Health
    "bmi": ["how-to-calculate-bmi", "how-much-water-should-i-drink"],
    "body-fat": ["how-to-calculate-bmi"],
    "ideal-weight": ["how-to-calculate-bmi"],
    "bmr": ["how-to-calculate-bmi", "how-many-calories-per-day"],
    "calorie": ["how-many-calories-per-day", "macro-splits-explained", "how-much-water-should-i-drink"],
    "calorie-deficit": ["how-many-calories-per-day", "macro-splits-explained"],
    "macro": ["macro-splits-explained"],
    "protein-intake": ["macro-splits-explained"],
    "water-intake": ["how-much-water-should-i-drink"],
    "pace": ["how-to-calculate-one-rep-max"],
    "one-rep-max": ["how-to-calculate-one-rep-max"],
    "heart-rate-zone": ["how-to-calculate-one-rep-max"],
    # Business
    "profit-margin": ["markup-vs-profit-margin", "break-even-analysis"],
    "markup": ["markup-vs-profit-margin"],
    "pricing": ["markup-vs-profit-margin", "break-even-analysis"],
    "discount": ["markup-vs-profit-margin"],
    "vat-gst": ["vat-vs-gst"],
    "cac": ["customer-acquisition-cost-and-ltv", "what-is-a-good-roas"],
    "ltv": ["customer-acquisition-cost-and-ltv"],
    "churn": ["customer-acquisition-cost-and-ltv"],
    "mrr-arr": ["customer-acquisition-cost-and-ltv"],
    "saas-quick-ratio": ["customer-acquisition-cost-and-ltv"],
    "conversion-rate": ["what-is-a-good-roas"],
    "roas": ["what-is-a-good-roas"],
    "email-list-growth": ["what-is-a-good-roas"],
    "breakeven": ["break-even-analysis"],
    "roi": ["break-even-analysis"],
    "freelance-project-quote": ["how-to-price-freelance-work"],
    "agency-hourly-rate": ["how-to-price-freelance-work"],
    # Real Estate
    "rental-yield": ["how-to-calculate-rental-yield"],
    "rent-vs-buy": ["rent-vs-buy"],
    "cap-rate": ["how-to-calculate-rental-yield"],
    "cash-on-cash-return": ["how-to-calculate-rental-yield"],
    "landlord-cash-flow": ["how-to-calculate-rental-yield"],
    # Construction
    "square-footage": ["how-much-concrete-do-i-need"],
    "wallpaper": ["how-much-paint-do-i-need"],
    "paint": ["how-much-paint-do-i-need"],
    "drywall": ["how-much-paint-do-i-need"],
    "concrete": ["how-much-concrete-do-i-need"],
    "gravel": ["how-much-concrete-do-i-need"],
    "hvac-btu-load": ["solar-panel-savings-explained"],
    "electrical-load": ["solar-panel-savings-explained"],
    "solar-panel-savings": ["solar-panel-savings-explained"],
}

GUIDE_TITLES = {
    "how-to-calculate-mortgage-payment": "How to Calculate a Mortgage Payment Yourself",
    "how-to-calculate-bmi": "How to Calculate Your BMI",
    "markup-vs-profit-margin": "Markup vs Profit Margin",
    "debt-snowball-vs-avalanche": "Debt Snowball vs Debt Avalanche",
    "debt-to-income-ratio-for-mortgage": "What Is a Good Debt-to-Income Ratio for a Mortgage?",
    "how-much-emergency-fund": "How Much Should I Save for an Emergency Fund?",
    "401k-vs-roth-ira": "401(k) vs Roth IRA vs Traditional IRA",
    "how-is-overtime-pay-calculated": "How Is Overtime Pay Calculated?",
    "how-many-calories-per-day": "How Many Calories Should You Eat Per Day?",
    "macro-splits-explained": "Macro Splits Explained",
    "how-much-water-should-i-drink": "How Much Water Should You Drink?",
    "how-to-calculate-one-rep-max": "How to Calculate Your One-Rep Max Safely",
    "customer-acquisition-cost-and-ltv": "How to Calculate Customer Acquisition Cost (CAC) and LTV",
    "break-even-analysis": "Break-Even Analysis",
    "what-is-a-good-roas": "What Is a Good ROAS?",
    "how-to-price-freelance-work": "How to Price Freelance Projects",
    "vat-vs-gst": "Sales Tax vs VAT vs GST",
    "how-to-calculate-rental-yield": "How to Calculate Rental Yield",
    "rent-vs-buy": "Rent vs Buy",
    "how-much-concrete-do-i-need": "How Much Concrete Do You Need?",
    "how-much-paint-do-i-need": "How to Calculate How Much Paint You Need",
    "solar-panel-savings-explained": "How Much Does Solar Save You?",
}

def process_file(path):
    s = open(path, encoding="utf-8").read()
    if MARKER in s:
        return ('marker', 0)

    slug = os.path.basename(path).replace(".html", "")
    guides = CALC_TO_GUIDES.get(slug, [])
    if not guides:
        return ('no-map', 0)

    # Match <div class="related"> with ANY indentation or quote style
    m = re.search(r'<div\s+class=["\']related["\']', s)
    if not m:
        return ('no-related', 0)

    insert_pos = m.start()
    line_start = s.rfind('\n', 0, insert_pos) + 1
    indent = s[line_start:insert_pos]

    items = []
    for g in guides:
        title = GUIDE_TITLES.get(g, g.replace("-", " ").title())
        items.append(f'{indent}    <li><a href="../guides/{g}.html">{title}</a></li>')

    block = f'{indent}<div class="related">\n'
    block += f'{indent}  <h2>Full guide</h2>\n'
    block += f'{indent}  <ul>\n'
    block += '\n'.join(items) + '\n'
    block += f'{indent}  </ul>\n'
    block += f'{indent}</div>\n\n'

    new_s = s[:insert_pos] + block + s[insert_pos:]
    new_s = new_s.replace('</body>', '  ' + MARKER + '\n</body>', 1)
    open(path, "w", encoding="utf-8").write(new_s)
    return ('ok', len(guides))

counts = {'ok': 0, 'marker': 0, 'no-map': 0, 'no-related': 0}
links_total = 0
files_updated = 0

for path in sorted(glob.glob("calculators/*.html")):
    status, n = process_file(path)
    counts[status] += 1
    if status == 'ok':
        files_updated += 1
        links_total += n

print(f"Total files: {sum(counts.values())}")
print(f"Files updated: {files_updated}")
print(f"Links added: {links_total}")
print(f"  ok: {counts['ok']}")
print(f"  skipped (already had marker): {counts['marker']}")
print(f"  skipped (not in map): {counts['no-map']}")
print(f"  skipped (no related block found): {counts['no-related']}")