/* Adds a "Toolkit" link to the footer of the page. */
(function () {
  /* EDIT THIS: the link of your toolkit site */
  var href = 'https://zurumedia.github.io/YOUR-REPO-NAME/';
  function add() {
    if (document.getElementById('slotz-toolkit-link')) return;
    var a = document.createElement('a');
    a.id = 'slotz-toolkit-link';
    a.href = href;
    a.textContent = 'Toolkit';
    a.style.cssText = 'display:inline-block;margin:0 10px;color:inherit;text-decoration:underline;font-weight:600';
    var f = document.querySelector('footer');
    if (f) { f.appendChild(a); }
    else {
      var w = document.createElement('div');
      w.style.cssText = 'text-align:center;padding:16px';
      w.appendChild(a); document.body.appendChild(w);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();
