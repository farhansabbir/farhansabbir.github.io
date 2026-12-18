// "Save CV as PDF": open every collapsed part, then the browser's print dialog (choose "Save as PDF").
document.getElementById('print-cv').addEventListener('click', function () {
  document.querySelectorAll('details').forEach(function (d) { d.open = true; });
  window.print();
});

// On a narrow screen the contributions calendar scrolls sideways: start it at the latest months.
var cal = document.querySelector('.calendar');
if (cal) {
  var toEnd = function () { cal.scrollLeft = cal.scrollWidth; };
  var img = cal.querySelector('img');
  if (img.complete) toEnd(); else img.addEventListener('load', toEnd);
}
