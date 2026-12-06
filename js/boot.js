/* ---------- boot sequence ---------- */
(function () {
  var html = document.documentElement;
  var boot = document.getElementById('boot');
  var out  = document.getElementById('boot-text');
  if (!html.classList.contains('booting') || !boot || !out) return;

  var CMD = 'boot deceitOS';
  var LINES = [
    '',
    '[    0.000000] Linux version 6.8.0-deceit (backdoore@deceit)',
    '[    0.000000] Command line: root=/dev/sda1 ro quiet splash',
    '[    0.013402] Memory: 640K/16384K available',
    '[    0.028117] Detected 4 CPU cores',
    '[    0.087115] EXT4-fs (sda1): mounted filesystem',
    '[    0.164338] systemd[1]: systemd 255 running in system mode',
    '',
    '         Starting Load Kernel Modules...',
    '[  OK  ] Finished Load Kernel Modules.',
    '         Starting mononoki Font Cache...',
    '[  OK  ] Started mononoki Font Cache.',
    '         Starting Explorer Daemon...',
    '[  OK  ] Started Explorer Daemon.',
    '[  OK  ] Reached target Graphical Interface.',
    '',
    'detected login: backdoore'
  ];

  /* dmesg timestamps dim, systemd [  OK  ] green */
  function printLine(text) {
    out.appendChild(document.createTextNode('\n'));
    if (text.indexOf('[  OK  ]') === 0) {
      var ok = document.createElement('span');
      ok.className = 'ok';
      ok.textContent = '[  OK  ]';
      out.appendChild(ok);
      out.appendChild(document.createTextNode(text.slice(8)));
      return;
    }
    var close = /^\[\s*\d/.test(text) ? text.indexOf(']') + 1 : 0;
    if (close > 0) {
      var ts = document.createElement('span');
      ts.className = 'ts';
      ts.textContent = text.slice(0, close);
      out.appendChild(ts);
      out.appendChild(document.createTextNode(text.slice(close)));
      return;
    }
    out.appendChild(document.createTextNode(text));
  }

  var timers = [];
  var done = false;

  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    document.removeEventListener('keydown', finish, true);
    boot.removeEventListener('click', finish);
    boot.classList.add('is-done');
    html.classList.remove('booting');          // releases the hero animations
    setTimeout(function () { boot.remove(); }, 500);
  }

  document.addEventListener('keydown', finish, true);
  boot.addEventListener('click', finish);

  var t = 0;
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }

  var cmdNode = document.createTextNode('boot: ');
  out.appendChild(cmdNode);

  CMD.split('').forEach(function (ch) {
    t += 45;
    at(t, function () { cmdNode.data += ch; });
  });

  t += 340;
  LINES.forEach(function (line) {
    t += 60;
    at(t, function () { printLine(line); });
  });

  t += 350;
  at(t, finish);
})();
