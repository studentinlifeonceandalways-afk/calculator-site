(function () {
  var tabs = document.querySelectorAll('.mode-tab');
  if (tabs.length === 0) return;
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = this.dataset.tab;
      document.querySelectorAll('.mode-tab').forEach(function (t) {
        t.classList.toggle('active', t.dataset.tab === mode);
      });
      document.querySelectorAll('[data-mode]').forEach(function (el) {
        var modes = el.dataset.mode.split(/\s+/);
        el.style.display = (modes.indexOf('all') !== -1 || modes.indexOf(mode) !== -1) ? '' : 'none';
      });
    });
  });
  tabs[0].click();
})();

function getActiveMode() {
  var active = document.querySelector('.mode-tab.active');
  return active ? active.dataset.tab : 'deposits';
}

function numOrZero(id) {
  var el = document.getElementById(id);
  if (!el) return 0;
  var val = (el.value || '').trim();
  if (val === '') return 0;
  var parsed = parseFloat(val);
  if (isNaN(parsed) || parsed < 0) return 0;
  return parsed;
}

function readSelectNum(id, fallback) {
  var el = document.getElementById(id);
  if (!el) return fallback;
  var v = parseFloat(el.value);
  return (isNaN(v) || v <= 0) ? fallback : v;
}

// Future value of a lump sum
function futureValue(P, r, n, t) {
  return P * Math.pow(1 + r / n, n * t);
}

window.calcCompound = function () {
  var mode = getActiveMode();
  var P = num('principal');
  var annualRate = num('rate');
  var t = num('years');

  if (P <= 0) throw new Error('Principal must be greater than 0');
  if (annualRate < 0) throw new Error('Interest rate cannot be negative');
  if (t < 0) throw new Error('Years cannot be negative');

  var r = annualRate / 100;

  /* ---------- Compare Compounding mode ---------- */
  if (mode === 'compare') {
    var fvMonthly = futureValue(P, r, 12, t);
    var fvQuarterly = futureValue(P, r, 4, t);
    var fvAnnual = futureValue(P, r, 1, t);

    return 'Monthly compounding: ' + money(fvMonthly) +
           ' | Quarterly compounding: ' + money(fvQuarterly) +
           ' | Annual compounding: ' + money(fvAnnual) +
           ' | Monthly vs annual difference: ' + money(fvMonthly - fvAnnual);
  }

  var n = readSelectNum('freq', 12);
  if (!n || n <= 0) throw new Error('Invalid compounding frequency');

  /* ---------- Lump Sum Only mode (original logic) ---------- */
  if (mode === 'lump') {
    var fv = futureValue(P, r, n, t);
    var interest = fv - P;
    var ear = (Math.pow(1 + r / n, n) - 1) * 100;

    return 'Future value: ' + money(fv) +
           ' | Total interest: ' + money(interest) +
           ' | Effective annual rate: ' + round(ear, 2) + '%';
  }

  /* ---------- With Regular Deposits mode (default) ---------- */
  var D = numOrZero('deposit');
  var depositsPerYear = readSelectNum('depositFrequency', 12);

  var fvPrincipal = futureValue(P, r, n, t);
  var totalContributions = 0;
  var fvDeposits = 0;

  if (D > 0 && t > 0) {
    var depositPeriods = Math.floor(t * depositsPerYear);
    // Effective rate per deposit period implied by the chosen compounding frequency
    var iPerPeriod = Math.pow(1 + r / n, n / depositsPerYear) - 1;

    if (depositPeriods > 0) {
      if (iPerPeriod === 0) {
        fvDeposits = D * depositPeriods;
      } else {
        fvDeposits = D * (Math.pow(1 + iPerPeriod, depositPeriods) - 1) / iPerPeriod;
      }
      totalContributions = D * depositPeriods;
    }

    // Grow the deposits for any remaining partial period up to full t
    var coveredYears = depositPeriods / depositsPerYear;
    var remainingYears = t - coveredYears;
    if (remainingYears > 0) {
      fvDeposits = fvDeposits * Math.pow(1 + r / n, n * remainingYears);
    }
  }

  var fvTotal = fvPrincipal + fvDeposits;
  var interestTotal = fvTotal - P - totalContributions;
  var earDeposits = (Math.pow(1 + r / n, n) - 1) * 100;

  if (totalContributions > 0) {
    return 'Future value: ' + money(fvTotal) +
           ' | Total contributions: ' + money(totalContributions) +
           ' | Total interest: ' + money(interestTotal) +
           ' | Effective annual rate: ' + round(earDeposits, 2) + '%';
  }

  // No deposits entered — fall back to the lump-sum summary
  return 'Future value: ' + money(fvTotal) +
         ' | Total interest: ' + money(interestTotal) +
         ' | Effective annual rate: ' + round(earDeposits, 2) + '%';
};