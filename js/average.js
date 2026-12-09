window.calcAverage = function () {
  var raw = document.getElementById('numbers').value;

  if (!raw || !raw.trim()) throw new Error('Enter at least one number');

  var parts = raw.split(/[\s,]+/).filter(function (s) { return s.length > 0; });
  if (parts.length === 0) throw new Error('Enter at least one number');

  var nums = [];
  for (var i = 0; i < parts.length; i++) {
    var v = parseFloat(parts[i]);
    if (isNaN(v)) throw new Error('"' + parts[i] + '" is not a valid number');
    nums.push(v);
  }

  var n = nums.length;
  var sum = 0;
  for (var j = 0; j < n; j++) sum += nums[j];
  var mean = sum / n;

  var sorted = nums.slice().sort(function (x, y) { return x - y; });
  var mid = Math.floor(n / 2);
  var median = (n % 2 === 0) ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  var freq = {};
  var maxFreq = 0;
  for (var m = 0; m < n; m++) {
    var key = String(nums[m]);
    freq[key] = (freq[key] || 0) + 1;
    if (freq[key] > maxFreq) maxFreq = freq[key];
  }
  var modes = [];
  for (var k in freq) {
    if (freq[k] === maxFreq) modes.push(k);
  }
  var modeText = (maxFreq === 1) ? 'No mode (all values appear once)' : modes.join(', ');

  return 'Count: ' + n +
    ' | Mean: ' + round(mean, 4) +
    ' | Median: ' + round(median, 4) +
    ' | Mode: ' + modeText;
};
