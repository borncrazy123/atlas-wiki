(function () {
  var button = document.querySelector('.copy-btn');
  if (!button) return;
  var label = button.textContent;
  var timer;

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (err) {}
    document.body.removeChild(area);
  }

  button.addEventListener('click', function () {
    var text = button.getAttribute('data-copy');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
    button.textContent = 'Copied';
    button.classList.add('copied');
    clearTimeout(timer);
    timer = setTimeout(function () {
      button.textContent = label;
      button.classList.remove('copied');
    }, 1800);
  });
})();
