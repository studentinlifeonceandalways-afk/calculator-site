import os, glob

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
        return 0
    slug = os.path.basename(path).replace(".html", "")
    guides = CALC_TO_GUIDES.get(slug, [])
    if not guides:
        return 0

    insert_marker = '      <div class="related">'
    insert_pos = s.find(insert_marker)
    if insert_pos == -1:
        return 0

    items_lines = []
    for g in guides:
        title = GUIDE_TITLES.get(g, g.replace("-", " ").title())
        items_lines.append(f'          <li><a href="../guides/{g}.html">{title}</a></li>')

    block = '      <div class="related">\n'
    block += '        <h2>Full guide</h2>\n'
    block += '        <ul>\n'
    block += '\n'.join(items_lines) + '\n'
    block += '        </ul>\n'
    block += '      </div>\n\n'

    new_s = s[:insert_pos] + block + s[insert_pos:]
    new_s = new_s.replace('</body>', '  ' + MARKER + '\n</body>', 1)
    open(path, "w", encoding="utf-8").write(new_s)
    return len(guides)

total = files_updated = links_added = 0
for path in sorted(glob.glob("calculators/*.html")):
    total += 1
    n = process_file(path)
    if n > 0:
        files_updated += 1
        links_added += n

print(f"Total files: {total}")
print(f"Files updated: {files_updated}")
print(f"Guide links added: {links_added}")