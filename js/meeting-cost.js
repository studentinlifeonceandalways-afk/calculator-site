window.calcMeetingCost = function () {
  var a = num('attendees');
  var r = num('rate');
  var d = num('duration');

  if (a <= 0) throw new Error('Attendee count must be greater than 0');
  if (a !== Math.floor(a)) throw new Error('Attendee count must be a whole number');
  if (r <= 0) throw new Error('Blended hourly rate must be greater than 0');
  if (d <= 0) throw new Error('Duration must be greater than 0');

  var hours = d / 60;
  var cost = a * r * hours;
  var attendeeHours = a * hours;

  return 'Meeting cost: ' + money(cost) + ' | Attendee-hours: ' + round(attendeeHours, 2);
};
