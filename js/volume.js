window.calcVolume = function () {
  var shapeEl = document.getElementById('shape');
  var shape = shapeEl ? shapeEl.value : 'prism';

  if (shape === 'prism') {
    var l = num('prismL');
    var w = num('prismW');
    var h = num('prismH');
    if (l <= 0 || w <= 0 || h <= 0) throw new Error('Prism length, width, and height must be greater than 0');
    return 'Rectangular prism volume: ' + round(l * w * h, 6) + ' cubic units (l × w × h)';
  }

  if (shape === 'cylinder') {
    var cr = num('cylR');
    var ch = num('cylH');
    if (cr <= 0 || ch <= 0) throw new Error('Cylinder radius and height must be greater than 0');
    return 'Cylinder volume: ' + round(Math.PI * cr * cr * ch, 6) + ' cubic units (π × r² × h)';
  }

  if (shape === 'sphere') {
    var sr = num('sphR');
    if (sr <= 0) throw new Error('Sphere radius must be greater than 0');
    return 'Sphere volume: ' + round((4 / 3) * Math.PI * sr * sr * sr, 6) + ' cubic units ((4/3) × π × r³)';
  }

  if (shape === 'cone') {
    var kr = num('coneR');
    var kh = num('coneH');
    if (kr <= 0 || kh <= 0) throw new Error('Cone radius and height must be greater than 0');
    return 'Cone volume: ' + round((1 / 3) * Math.PI * kr * kr * kh, 6) + ' cubic units ((1/3) × π × r² × h)';
  }

  throw new Error('Unknown solid selected');
};
