// 2026년 기록을 활동 종류별로 걸러 본다. 스크립트가 꺼져 있으면 전체 목록이 그대로 보인다.
(function () {
  var buttons = document.querySelectorAll('.filters button');
  var months = document.querySelectorAll('.month');
  var count = document.querySelector('[data-count]');
  if (!buttons.length) return;

  function apply(kind) {
    var shown = 0;
    months.forEach(function (month) {
      var any = false;
      month.querySelectorAll('.event').forEach(function (ev) {
        var show = kind === 'all' || ev.dataset.kind === kind;
        ev.hidden = !show;
        if (show) { any = true; shown += 1; }
      });
      month.hidden = !any;
    });
    if (count) count.textContent = shown;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filter === kind));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.filter); });
  });
})();
