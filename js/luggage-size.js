/* Luggage Size Calculator — CalcHub */
function lsOptional(id) {
  var el = document.getElementById(id);
  if (!el) return null;
  var v = parseFloat(el.value);
  return isNaN(v) ? null : v;
}

window.calcLuggageSize = function () {
  var length = num('bagLength');
  var width = num('bagWidth');
  var height = num('bagHeight');
  var limit = num('linearLimit');

  var dimEl = document.getElementById('dimUnit');
  var limEl = document.getElementById('limitUnit');
  var dimUnit = dimEl ? dimEl.value : 'cm';
  var limitUnit = limEl ? limEl.value : 'cm';

  if (length <= 0 || width <= 0 || height <= 0) {
    throw new Error('Length, width and height must all be greater than 0.');
  }
  if (limit <= 0) throw new Error('The airline linear limit must be greater than 0.');

  var dimFactor = dimUnit === 'in' ? 2.54 : 1;
  var limFactor = limitUnit === 'in' ? 2.54 : 1;

  var sumCm = (length + width + height) * dimFactor;
  var limitCm = limit * limFactor;

  var sumIn = sumCm / 2.54;
  var limitIn = limitCm / 2.54;

  var verdict;
  if (sumCm <= limitCm) {
    verdict = 'PASS — ' + round(limitCm - sumCm, 2) + ' cm (' + round(limitIn - sumIn, 2) + ' in) under the limit';
  } else {
    verdict = 'FAIL — ' + round(sumCm - limitCm, 2) + ' cm (' + round(sumIn - limitIn, 2) + ' in) over the limit';
  }

  var weight = lsOptional('bagWeight');
  var weightText = weight === null ? '' : ' | Bag weight: ' + round(weight, 2) + ' kg (informational only)';

  return 'Linear size: ' + round(sumCm, 2) + ' cm (' + round(sumIn, 2) + ' in)' +
    ' | Limit: ' + round(limitCm, 2) + ' cm (' + round(limitIn, 2) + ' in)' +
    ' | ' + verdict + weightText;
};
