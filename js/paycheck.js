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
  return active ? active.dataset.tab : 'basic';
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

window.calcPaycheck = function () {
  var mode = getActiveMode();
  var salary = num('salary');
  var fed = num('federal');
  var fica = num('fica');

  var freqEl = document.getElementById('frequency');
  var freq = freqEl ? parseFloat(freqEl.value) : 26;
  if (!freq || freq <= 0) freq = 26;

  if (salary <= 0) throw new Error('Salary must be greater than 0');
  if (fed < 0 || fica < 0) throw new Error('Tax rates cannot be negative');

  var stateRate = 0;
  var preTaxTotal = 0;
  var k401 = 0;
  var hsa = 0;
  var otherPretax = 0;

  /* ---------- With State Tax mode input ---------- */
  if (mode === 'state') {
    stateRate = num('state');
    if (stateRate < 0) throw new Error('State tax rate cannot be negative');
    if (stateRate > 20) throw new Error('State tax rate looks too high (>20%)');
  }

  /* ---------- With Pre-Tax Deductions mode input ---------- */
  if (mode === 'deductions') {
    k401 = numOrZero('preTax401k');
    hsa = numOrZero('preTaxHSA');
    otherPretax = numOrZero('pretax');

    if (k401 < 0 || hsa < 0 || otherPretax < 0) {
      throw new Error('Pre-tax amounts cannot be negative');
    }
    if (k401 >= 100) throw new Error('401(k) contribution must be less than 100% of gross pay');

    var k401Amount = salary * k401 / 100;
    var hsaAnnual = hsa * 12;
    preTaxTotal = k401Amount + hsaAnnual + otherPretax;

    if (preTaxTotal >= salary) {
      throw new Error('Pre-tax deductions cannot exceed salary');
    }
  }

  var taxable = salary - preTaxTotal;
  var totalRate = (fed + stateRate + fica) / 100;
  var deductions = taxable * totalRate;
  var annualNet = salary - preTaxTotal - deductions;

  var grossPer = salary / freq;
  var netPer = annualNet / freq;
  var dedPer = grossPer - netPer;

  if (mode === 'deductions') {
    var preTaxPer = preTaxTotal / freq;
    var taxPer = dedPer - preTaxPer;
    return 'Gross per paycheck: ' + money(grossPer) +
           ' | Pre-tax deductions per paycheck: ' + money(preTaxPer) +
           ' | Tax per paycheck: ' + money(taxPer) +
           ' | Net per paycheck: ' + money(netPer) +
           ' | Annual net: ' + money(annualNet);
  }

  return 'Gross per paycheck: ' + money(grossPer) +
         ' | Deductions per paycheck: ' + money(dedPer) +
         ' | Net per paycheck: ' + money(netPer) +
         ' | Annual net: ' + money(annualNet);
};