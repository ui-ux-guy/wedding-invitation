(function () {
  // Countdown (month is 0-based: 5 = June)
  var target = new Date(2027, 5, 12, 16, 0, 0).getTime();

  function tick() {
    var diff = Math.max(0, target - Date.now());
    document.getElementById('d').textContent = Math.floor(diff / 864e5);
    document.getElementById('h').textContent = Math.floor(diff % 864e5 / 36e5);
    document.getElementById('m').textContent = Math.floor(diff % 36e5 / 6e4);
  }
  tick();
  setInterval(tick, 30000);

  // RSVP
  var form = document.getElementById('rsvp-form');
  var thanks = document.getElementById('thanks');

  function show(att, name) {
    form.style.display = 'none';
    thanks.style.display = 'block';
    document.getElementById('thanks-msg').textContent = att === 'yes'
      ? name + ', we can’t wait to celebrate with you.'
      : name + ', we’ll miss you and are grateful for your love.';
  }

  try {
    var saved = JSON.parse(localStorage.getItem('rsvp') || 'null');
    if (saved) show(saved.att, saved.name);
  } catch (e) {}

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var data = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      att: form.att.value,
      guests: document.getElementById('guests').value,
      note: document.getElementById('note').value.trim()
    };
    try { localStorage.setItem('rsvp', JSON.stringify(data)); } catch (e) {}
    show(data.att, data.name.split(' ')[0]);
  });
})();