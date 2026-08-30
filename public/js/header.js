// =========================== MOBILE NAV TOGGLE ===========================
(function () {
  var toggle = document.getElementById('navToggle');
  var panel = document.getElementById('mobileNav');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', function () {
    var isOpen = !panel.hidden;
    panel.hidden = isOpen;
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
})();

// =========================== SEARCH PANEL ===========================
(function () {
  var toggle = document.getElementById('searchToggle');
  var panel = document.getElementById('searchPanel');
  var closeBtn = document.getElementById('searchClose');
  var input = document.getElementById('searchInput');
  var clearBtn = document.getElementById('searchClear');

  if (!toggle || !panel) return;

  function openPanel() {
    panel.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    setTimeout(function () { input.focus(); }, 150);
  }

  function closePanel() {
    panel.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function toggleClearBtn() {
    clearBtn.hidden = input.value.length === 0;
  }

  toggle.addEventListener('click', function () {
    panel.classList.contains('open') ? closePanel() : openPanel();
  });
  closeBtn.addEventListener('click', closePanel);

  input.addEventListener('input', toggleClearBtn);

  clearBtn.addEventListener('click', function () {
    input.value = '';
    clearBtn.hidden = true;
    input.focus();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
  });
})();