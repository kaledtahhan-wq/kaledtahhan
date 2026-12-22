/* Atlas early boot: embedded layout class + inherit host theme before first paint.
   Loaded synchronously from <head>; the static build leaves src scripts as-is. */
(function () {
  try {
    var q = location.search || '';
    if (/(?:^|[?&])embed=1(?:&|$)/.test(q)) document.documentElement.classList.add('atlas-embedded');
    if (window.parent && window.parent !== window) {
      try {
        var pt = window.parent.document.documentElement.getAttribute('data-theme');
        if (pt === 'dark' || pt === 'light') document.documentElement.setAttribute('data-theme', pt);
      } catch (e) {}
    }
  } catch (e) {}
})();
