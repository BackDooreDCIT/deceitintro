(function () {
  var nav = document.getElementById('nav');
  var sentinel = document.getElementById('nav-sentinel');
  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('is-visible', !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  var explorer = document.getElementById('explorer');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tree-item'));
  if (!explorer || !tabs.length) return;

  var byKey = {};
  tabs.forEach(function (tab) {
    var panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (!panel) return;
    byKey[tab.dataset.key] = {
      tab: tab,
      panel: panel,
      parent: tab.dataset.parent || null,
      folder: tab.hasAttribute('data-folder'),
      open: tab.getAttribute('aria-expanded') === 'true'
    };
  });

  // a node shows only when every folder above it is open
  function isVisible(key) {
    var p = byKey[key] && byKey[key].parent;
    while (p) {
      if (!byKey[p] || !byKey[p].open) return false;
      p = byKey[p].parent;
    }
    return true;
  }

  function visibleTabs() {
    return tabs.filter(function (t) { return isVisible(t.dataset.key); });
  }

  function render() {
    Object.keys(byKey).forEach(function (k) {
      var node = byKey[k];
      var shown = isVisible(k);
      node.tab.hidden = !shown;
      if (node.folder) {
        node.tab.setAttribute('aria-expanded', node.open ? 'true' : 'false');
        node.tab.querySelector('.marker').textContent = node.open ? '▾' : '▸';
      }
    });
  }

  function revealAncestors(key) {
    var p = byKey[key] && byKey[key].parent;
    while (p) {
      if (byKey[p]) byKey[p].open = true;
      p = byKey[p] ? byKey[p].parent : null;
    }
  }

  function activate(key, moveFocus) {
    if (!byKey[key]) return;
    revealAncestors(key);
    Object.keys(byKey).forEach(function (k) {
      var on = (k === key);
      byKey[k].tab.setAttribute('aria-selected', on ? 'true' : 'false');
      byKey[k].tab.tabIndex = on ? 0 : -1;
      byKey[k].panel.hidden = !on;
    });
    render();
    if (moveFocus) byKey[key].tab.focus();
  }

  function open(key, moveFocus) {
    activate(key, moveFocus);
    history.replaceState(null, '', '#' + key);
  }

  tabs.forEach(function (tab) {
    var key = tab.dataset.key;

    tab.addEventListener('click', function () {
      // clicking a folder opens its listing and toggles the branch
      if (byKey[key].folder && byKey[key].tab.getAttribute('aria-selected') === 'true') {
        byKey[key].open = !byKey[key].open;
      } else if (byKey[key].folder) {
        byKey[key].open = true;
      }
      open(key);
    });

    tab.addEventListener('keydown', function (e) {
      var shown = visibleTabs();
      var i = shown.indexOf(tab);
      var node = byKey[key];
      var next = null;

      if (e.key === 'ArrowDown' || e.key === 'j')      next = shown[i + 1];
      else if (e.key === 'ArrowUp' || e.key === 'k')   next = shown[i - 1];
      else if (e.key === 'Home')                       next = shown[0];
      else if (e.key === 'End')                        next = shown[shown.length - 1];

      else if (e.key === 'ArrowRight' || e.key === 'l') {
        e.preventDefault();
        if (node.folder && !node.open) { node.open = true; open(key, true); }
        else if (node.folder) { next = shown[i + 1]; }
      }

      else if (e.key === 'ArrowLeft' || e.key === 'h') {
        e.preventDefault();
        if (node.folder && node.open) { node.open = false; open(key, true); }
        else if (node.parent) { next = byKey[node.parent].tab; }
      }

      if (next) { e.preventDefault(); open(next.dataset.key, true); }
    });
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href^="#"]');
    if (!link) return;
    var key = link.getAttribute('href').slice(1);
    if (!byKey[key]) return;
    e.preventDefault();
    open(key);
    explorer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  var initial = location.hash.slice(1);
  render();
  activate(byKey[initial] ? initial : tabs[0].dataset.key);
})();

