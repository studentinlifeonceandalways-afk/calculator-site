window.calcStandardDeviation = function () {
  var raw = document.getElementById('numbers').value;

  if (!raw || !raw.trim()) throw new Error('Enter at least two numbers');

  var parts = raw.split(/[\s,]+/).filter(function (s) { return s.length > 0; });
  var nums = [];
  for (var i = 0; i < parts.length; i++) {
    var v = parseFloat(parts[i]);
    if (isNaN(v)) throw new Error('"' + parts[i] + '" is not a valid number');
    nums.push(v);
  }

  var n = nums.length;
  if (n < 2) throw new Error('Sample standard deviation requires at least two numbers');

  var sum = 0;
  for (var j = 0; j < n; j++) sum += nums[j];
  var mean = sum / n;

  var sq = 0;
  for (var k = 0; k < n; k++) {
    var d = nums[k] - mean;
    sq += d * d;
  }

  var popVar = sq / n;
  var sampVar = sq / (n - 1);
  var popSD = Math.sqrt(popVar);
  var sampSD = Math.sqrt(sampVar);

  return 'Count: ' + n +
    ' | Mean: ' + round(mean, 4) +
    ' | Population σ: ' + round(popSD, 6) +
    ' | Population variance σ²: ' + round(popVar, 6) +
    ' | Sample s: ' + round(sampSD, 6) +
    ' | Sample variance s²: ' + round(sampVar, 6);
};
