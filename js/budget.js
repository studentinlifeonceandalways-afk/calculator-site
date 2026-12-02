window.calcBudget = function () {
  var income = num('income');
  var needs = num('needsPct');
  var wants = num('wantsPct');
  var savings = num('savingsPct');

  if (income <= 0) throw new Error('Income must be greater than 0');
  if (needs < 0 || wants < 0 || savings < 0) throw new Error('Percentages cannot be negative');

  var total = needs + wants + savings;
  if (Math.abs(total - 100) > 0.01) {
    throw new Error('Percentages must total 100% (currently ' + round(total, 2) + '%)');
  }

  return 'Needs: ' + money(income * needs / 100) +
         ' | Wants: ' + money(income * wants / 100) +
         ' | Savings: ' + money(income * savings / 100);
};
