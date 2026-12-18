// Citation style picker and copy buttons for _includes/cite.html. The chosen style is remembered in this browser.
(function () {
  if (window.__citeReady) return; window.__citeReady = true;
  var KEY = 'coconut-cite-style';
  function apply(style) {
    document.querySelectorAll('[data-cite]').forEach(function (root) {
      var known = root.querySelector('[data-cite-style="' + style + '"]');
      if (!known) return;
      root.querySelectorAll('[data-cite-style]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.citeStyle === style)); });
      root.querySelectorAll('.cite-item__s').forEach(function (el) { el.hidden = el.dataset.style !== style; });
    });
  }
  function init() {
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved) apply(saved);
    document.addEventListener('click', function (e) {
      var pick = e.target.closest('[data-cite-style]');
      if (pick) { apply(pick.dataset.citeStyle); try { localStorage.setItem(KEY, pick.dataset.citeStyle); } catch (err) {} return; }
      var copy = e.target.closest('[data-cite-copy]');
      if (copy) {
        var shown = copy.parentElement.querySelector('.cite-item__s:not([hidden])');
        if (!shown || !navigator.clipboard) return;
        navigator.clipboard.writeText(shown.innerText.trim()).then(function () {
          copy.textContent = 'Copied'; setTimeout(function () { copy.textContent = 'Copy'; }, 1600);
        });
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
