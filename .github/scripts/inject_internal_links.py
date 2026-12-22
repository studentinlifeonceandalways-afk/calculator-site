import re, os, glob

BASE = "https://hubcalculator.net/"

# Keyword -> target slug. The script only links within the same category,
# so a keyword that appears on a Finance page can only link to a Finance sibling.
KEYWORDS = {
    # Finance
    "mortgage": "mortgage",
    "down payment": "down-payment",
    "refinanc": "refinance-breakeven",
    "auto loan": "auto-loan",
    "personal loan": "personal-loan",
    "lease": "lease-vs-buy-car",
    "student loan": "student-loan",
    "credit card": "credit-card-payoff",
    "debt snowball": "debt-snowball",
    "debt avalanche": "debt-avalanche",
    "compound interest": "compound-interest",
    "savings goal": "savings-goal",
    "emergency fund": "emergency-fund",
    "retirement savings": "retirement-savings",
    "401(k)": "401k",
    "traditional IRA": "roth-vs-traditional-ira",
    "investment return": "investment-return",
    "hourly wage": "hourly-to-salary",
    "annual salary": "salary-to-hourly",
    "paycheck": "paycheck",
    "overtime pay": "overtime-pay",
    "freelance rate": "freelance-rate",
    "monthly budget": "budget",
    "net worth": "net-worth",
    "inflation": "inflation",
    "tip amount": "tip",
    "bill split": "bill-split",
    "sales tax": "sales-tax",
    "income tax": "income-tax",
    "currency exchange": "currency-converter",
    "dividend income": "dividend-income",
    "crypto profit": "crypto-profit",
    "affordability": "mortgage-affordability",

    # Health
    "BMI": "bmi",
    "body fat": "body-fat",
    "ideal weight": "ideal-weight",
    "BMR": "bmr",
    "daily calorie": "calorie",
    "calorie deficit": "calorie-deficit",
    "macro split": "macro",
    "protein intake": "protein-intake",
    "water intake": "water-intake",
    "alcohol calorie": "alcohol-calorie",
    "running pace": "pace",
    "one-rep max": "one-rep-max",
    "heart rate zone": "heart-rate-zone",
    "due date": "pregnancy-due-date",
    "ovulation window": "ovulation",
    "sleep duration": "sleep",

    # Business
    "profit margin": "profit-margin",
    "markup": "markup",
    "pricing": "pricing",
    "discount": "discount",
    "commission": "commission",
    "VAT": "vat-gst",
    "GST": "vat-gst",
    "Etsy": "etsy-amazon-fee",
    "Amazon": "etsy-amazon-fee",
    "dropshipping": "dropshipping-profit",
    "acquisition cost": "cac",
    "lifetime value": "ltv",
    "churn": "churn",
    "MRR": "mrr-arr",
    "ARR": "mrr-arr",
    "quick ratio": "saas-quick-ratio",
    "conversion rate": "conversion-rate",
    "ROAS": "roas",
    "email list": "email-list-growth",
    "payroll": "payroll-cost",
    "shipping cost": "shipping-cost",
    "invoice": "invoice-total",
    "inventory turnover": "inventory-turnover",
    "break-even": "breakeven",
    "return on investment": "roi",
    "freelance project": "freelance-project-quote",
    "agency": "agency-hourly-rate",

    # Real Estate
    "closing costs": "closing-costs",
    "property tax": "property-tax",
    "home equity": "home-equity",
    "down payment assistance": "down-payment-assistance",
    "rental yield": "rental-yield",
    "rent vs buy": "rent-vs-buy",
    "rent versus buy": "rent-vs-buy",
    "cap rate": "cap-rate",
    "cash-on-cash": "cash-on-cash-return",
    "Airbnb": "airbnb-income",
    "landlord": "landlord-cash-flow",
    "renovation budget": "home-renovation-budget",
    "security deposit": "security-deposit",
    "moving cost": "move-cost",

    # Construction
    "square footage": "square-footage",
    "flooring": "flooring",
    "tile": "tile",
    "wallpaper": "wallpaper",
    "paint": "paint",
    "drywall": "drywall",
    "insulation": "insulation",
    "concrete": "concrete",
    "gravel": "gravel",
    "mulch": "mulch",
    "topsoil": "topsoil",
    "asphalt": "asphalt",
    "lumber": "lumber",
    "decking": "decking",
    "fence": "fence",
    "roofing": "roofing",
    "HVAC": "hvac-btu-load",
    "electrical load": "electrical-load",
    "solar panel": "solar-panel-savings",
    "home improvement": "home-improvement-roi",

    # Math
    "percentage": "percentage",
    "fraction": "fraction",
    "average": "average",
    "ratio": "ratio",
    "triangle": "triangle",
    "circle": "circle",
    "area": "area",
    "volume": "volume",
    "quadratic": "quadratic",
    "scientific notation": "scientific-notation",
    "standard deviation": "standard-deviation",
    "probability": "probability",
    "GPA": "gpa",
    "grade": "grade",
    "test score": "test-score",
    "final grade": "final-grade-needed",

    # Date
    "age": "age",
    "date difference": "date-difference",
    "countdown": "countdown",
    "hours": "hours",
    "timesheet": "timesheet",
    "overtime hours": "overtime",
    "business days": "business-days",
    "time zone": "time-zone-converter",
    "meeting cost": "meeting-cost",
    "Pomodoro": "pomodoro",

    # Converter
    "unit converter": "unit-converter",
    "temperature": "temperature",
    "length": "length",
    "weight": "weight",
    "cooking measurement": "cooking-measurement",
    "recipe scaling": "recipe-scaling",
    "fuel economy": "fuel-economy",
    "fuel cost": "fuel-cost",
    "EV charging": "ev-charging-cost",
    "road trip": "road-trip-cost",
    "travel budget": "travel-budget",
    "luggage": "luggage-size",

    # Food
    "recipe scaler": "recipe-scaler",
    "serving size": "serving-size",
    "recipe macros": "macros-for-recipes",
    "pizza dough": "pizza-dough",
    "bread hydration": "bread-hydration",
    "coffee ratio": "coffee-ratio",
    "cooking time": "cooking-time-converter",
}

CATEGORIES = {
    "finance": ["mortgage", "mortgage-affordability", "refinance-breakeven", "down-payment",
                "auto-loan", "personal-loan", "lease-vs-buy-car",
                "student-loan", "credit-card-payoff", "debt-snowball", "debt-avalanche",
                "compound-interest", "savings-goal", "emergency-fund", "retirement-savings",
                "401k", "roth-vs-traditional-ira", "investment-return",
                "hourly-to-salary", "salary-to-hourly", "paycheck", "overtime-pay", "freelance-rate",
                "budget", "net-worth", "inflation",
                "tip", "bill-split", "sales-tax", "income-tax", "currency-converter",
                "dividend-income", "crypto-profit"],
    "health": ["bmi", "body-fat", "ideal-weight", "bmr",
               "calorie", "calorie-deficit", "macro", "protein-intake", "water-intake",
               "alcohol-calorie",
               "pace", "one-rep-max", "heart-rate-zone",
               "pregnancy-due-date", "ovulation",
               "sleep"],
    "business": ["profit-margin", "markup", "pricing", "discount", "commission", "vat-gst",
                 "etsy-amazon-fee", "dropshipping-profit",
                 "cac", "ltv", "churn", "mrr-arr", "saas-quick-ratio", "conversion-rate",
                 "roas", "email-list-growth",
                 "payroll-cost", "shipping-cost", "invoice-total", "inventory-turnover",
                 "breakeven", "roi",
                 "freelance-project-quote", "agency-hourly-rate"],
    "realestate": ["closing-costs", "property-tax", "home-equity", "down-payment-assistance",
                   "rental-yield", "rent-vs-buy", "cap-rate", "cash-on-cash-return",
                   "airbnb-income", "landlord-cash-flow",
                   "home-renovation-budget", "security-deposit", "move-cost"],
    "construction": ["square-footage", "flooring", "tile", "wallpaper",
                     "paint", "drywall", "insulation",
                     "concrete", "gravel", "mulch", "topsoil", "asphalt",
                     "lumber", "decking", "fence",
                     "roofing", "hvac-btu-load", "electrical-load", "solar-panel-savings",
                     "home-improvement-roi"],
    "math": ["percentage", "fraction", "average", "ratio",
             "triangle", "circle", "area", "volume",
             "quadratic", "scientific-notation",
             "standard-deviation", "probability",
             "gpa", "grade", "test-score", "final-grade-needed"],
    "date": ["age", "date-difference", "countdown",
             "hours", "timesheet", "overtime",
             "business-days", "time-zone-converter",
             "meeting-cost", "pomodoro"],
    "converter": ["unit-converter", "temperature", "length", "weight",
                  "cooking-measurement", "recipe-scaling",
                  "fuel-economy", "fuel-cost", "ev-charging-cost", "road-trip-cost",
                  "travel-budget", "luggage-size"],
    "food": ["recipe-scaler", "serving-size", "macros-for-recipes",
             "pizza-dough", "bread-hydration", "coffee-ratio", "cooking-time-converter"],
}

MARKER = "<!-- internal-links-auto -->"
MAX_LINKS = 3  # contextual links added per page

def get_category(slug):
    for cat, slugs in CATEGORIES.items():
        if slug in slugs:
            return cat
    return None

def keywords_for_category(category):
    result = {}
    for kw, slug in KEYWORDS.items():
        if get_category(slug) == category:
            result[kw] = slug
    return result

def process_file(path):
    """Return (links_added, list_of_(keyword, target))."""
    slug = os.path.basename(path).replace(".html", "")
    category = get_category(slug)
    if not category:
        return 0, []

    s = open(path, encoding="utf-8").read()
    if MARKER in s:
        return 0, []

    linked = set(re.findall(r'href="([a-z0-9-]+)\.html"', s))
    linked.add(slug)

    siblings = set(CATEGORIES[category]) - linked
    if not siblings:
        return 0, []

    available = {kw: t for kw, t in keywords_for_category(category).items() if t in siblings}
    if not available:
        return 0, []

    # Sort longest keywords first so multi-word phrases win over short ones.
    ordered = sorted(available.items(), key=lambda x: -len(x[0]))

    main_start = s.find('<section class="calc-page">')
    if main_start == -1:
        return 0, []
    main_end = s.find('</section>', main_start)
    if main_end == -1:
        return 0, []

    main = s[main_start:main_end]
    links_added = 0
    added = []

    def process(m, tag):
        nonlocal links_added
        if links_added >= MAX_LINKS:
            return m.group(0)
        opening, content, closing = m.group(1), m.group(2), m.group(3)
        if '<a ' in content or '<a>' in content:
            return m.group(0)

        new_content = content
        for kw, target in ordered:
            if links_added >= MAX_LINKS:
                break
            if target in linked:
                continue
            if kw.islower():
                pat = re.compile(r'(?<![A-Za-z0-9])(' + re.escape(kw) + r')(?![A-Za-z0-9])', re.IGNORECASE)
            else:
                pat = re.compile(r'(?<![A-Za-z0-9])(' + re.escape(kw) + r')(?![A-Za-z0-9])')
            mm = pat.search(new_content)
            if mm:
                text = mm.group(1)
                anchor = '<a href="' + target + '.html">' + text + '</a>'
                new_content = new_content[:mm.start()] + anchor + new_content[mm.end():]
                linked.add(target)
                links_added += 1
                added.append((kw, target))

        if new_content != content:
            return opening + new_content + closing
        return m.group(0)

    p_pat = re.compile(r'(<p(?:\s[^>]*)?>)([^<>]+)(</p>)')
    li_pat = re.compile(r'(<li>)([^<>]+)(</li>)')

    new_main = p_pat.sub(lambda m: process(m, 'p'), main)
    new_main = li_pat.sub(lambda m: process(m, 'li'), new_main)

    if new_main != main:
        s2 = s[:main_start] + new_main + s[main_end:]
        # Insert marker just before </body> so re-runs skip this file.
        if MARKER not in s2:
            s2 = s2.replace('</body>', '  ' + MARKER + '\n</body>', 1)
        open(path, "w", encoding="utf-8").write(s2)

    return links_added, added

total_files = 0
files_changed = 0
total_links = 0
per_file = []

for path in sorted(glob.glob("calculators/*.html")):
    total_files += 1
    n, added = process_file(path)
    if n > 0:
        files_changed += 1
        total_links += n
        per_file.append((os.path.basename(path), n, added))

print(f"Processed: {total_files} files")
print(f"Changed:   {files_changed} files")
print(f"Links added: {total_links}")
if per_file:
    print("\nSample of pages changed (first 10):")
    for fname, n, added in per_file[:10]:
        kw_list = ", ".join(f"{kw}->{target}" for kw, target in added)
        print(f"  {fname}: +{n} ({kw_list})")