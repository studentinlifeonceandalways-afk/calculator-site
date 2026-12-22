import re, os, glob
from bs4 import BeautifulSoup, NavigableString

BASE = "https://hubcalculator.net/"
MARKER = "<!-- internal-links-auto:v2 -->"
OLD_MARKER = "<!-- internal-links-auto -->"
MAX_LINKS = 4

KEYWORDS = {
    # Finance
    "mortgage": "mortgage",
    "down payment": "down-payment",
    "refinance": "refinance-breakeven",
    "refinancing": "refinance-breakeven",
    "refinanced": "refinance-breakeven",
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
    "Roth IRA": "roth-vs-traditional-ira",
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
    "weight loss": "calorie-deficit",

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
    "CAC": "cac",
    "lifetime value": "ltv",
    "LTV": "ltv",
    "churn": "churn",
    "MRR": "mrr-arr",
    "ARR": "mrr-arr",
    "quick ratio": "saas-quick-ratio",
    "SaaS": "saas-quick-ratio",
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
    "percent": "percentage",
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
    "hydration": "bread-hydration",
    "sourdough": "bread-hydration",
    "levain": "bread-hydration",
    "coffee ratio": "coffee-ratio",
    "espresso": "coffee-ratio",
    "pour-over": "coffee-ratio",
    "brew ratio": "coffee-ratio",
    "convection": "cooking-time-converter",
    "fan oven": "cooking-time-converter",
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

def get_category(slug):
    for cat, slugs in CATEGORIES.items():
        if slug in slugs:
            return cat
    return None

def keywords_for_category(category):
    return {kw: slug for kw, slug in KEYWORDS.items() if get_category(slug) == category}

def keyword_pattern(kw):
    base = re.escape(kw)
    if kw.islower():
        return re.compile(r'(?<![A-Za-z0-9])' + base + r'(?![A-Za-z0-9])', re.IGNORECASE)
    return re.compile(r'(?<![A-Za-z0-9])' + base + r'(?![A-Za-z0-9])')

def is_inside_anchor(node):
    p = node.parent
    while p is not None:
        if getattr(p, 'name', None) == 'a':
            return True
        p = p.parent
    return False

def process_file(path):
    slug = os.path.basename(path).replace('.html', '')
    category = get_category(slug)
    if not category:
        return 0, []

    s = open(path, encoding='utf-8').read()
    if MARKER in s:
        return 0, []
    if OLD_MARKER in s:
        s = s.replace(OLD_MARKER, '')

    linked = set(re.findall(r'href="(?:[^"]*/)?([a-z0-9-]+)\.html"', s))
    linked.add(slug)

    siblings = set(CATEGORIES[category]) - linked
    if not siblings:
        return 0, []

    available = {kw: t for kw, t in keywords_for_category(category).items() if t in siblings}
    if not available:
        return 0, []

    ordered = sorted(available.items(), key=lambda x: -len(x[0]))

    links_added = 0
    added = []

    for _ in range(MAX_LINKS):
        soup = BeautifulSoup(s, 'html.parser')
        section = soup.find('section', class_='calc-page')
        if not section:
            break

        found = False
        for block in section.find_all(['p', 'li']):
            for node in list(block.find_all(string=True)):
                if is_inside_anchor(node):
                    continue
                text = str(node)
                if len(text.strip()) < 3:
                    continue

                for kw, target in ordered:
                    if target in linked:
                        continue
                    mm = keyword_pattern(kw).search(text)
                    if mm:
                        before = text[:mm.start()]
                        match_text = mm.group(0)
                        after = text[mm.end():]

                        new_anchor = soup.new_tag('a', href=target + '.html')
                        new_anchor.string = match_text

                        parts = []
                        if before:
                            parts.append(NavigableString(before))
                        parts.append(new_anchor)
                        if after:
                            parts.append(NavigableString(after))
                        node.replace_with(*parts)

                        linked.add(target)
                        links_added += 1
                        added.append((kw, target))
                        found = True
                        break
                if found:
                    break
            if found:
                break

        if not found:
            break
        s = str(soup)

    if links_added > 0:
        if MARKER not in s:
            s = s.replace('</body>', '  ' + MARKER + '\n</body>', 1)
        open(path, 'w', encoding='utf-8').write(s)

    return links_added, added

total_files = 0
files_changed = 0
total_links = 0
zero_link_files = []

for path in sorted(glob.glob('calculators/*.html')):
    total_files += 1
    n, added = process_file(path)
    if n > 0:
        files_changed += 1
        total_links += n
    else:
        slug = os.path.basename(path).replace('.html', '')
        category = get_category(slug)
        s = open(path, encoding='utf-8').read()
        already = MARKER in s
        zero_link_files.append((os.path.basename(path), category, 'already-processed' if already else 'no-match'))

print(f'Processed: {total_files} files')
print(f'Changed:   {files_changed} files')
print(f'Links added: {total_links}')
print(f'No links:  {len(zero_link_files)} files')
print()
print('Pages with no new links (first 25):')
for fname, cat, reason in zero_link_files[:25]:
    print(f'  {fname} [{cat}] — {reason}')