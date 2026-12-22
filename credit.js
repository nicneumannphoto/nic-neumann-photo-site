/* Second-photographer credit: a cream asterisk on each listed photo, plus a footer note.
   To credit another photo, add its number to PHOTOS. */
(function () {
  var PHOTOS = ['011', '014', '028', '044', '059', '069'];
  var MATCH = new RegExp('weddings-(' + PHOTOS.join('|') + ')(-\\d+)?\\.(jpe?g|webp)');
  var marks = new Map();

  function place(img, mark) {
    var box = img.parentElement;
    if (box.tagName === 'PICTURE') box = box.parentElement;
    if (mark.parentElement !== box) {
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      box.appendChild(mark);
    }
    var style = getComputedStyle(img);
    var edge = parseFloat(style.borderRightWidth) || 0;
    var left = img.offsetLeft + img.offsetWidth - edge - mark.offsetWidth - 10;
    var top = img.offsetTop + img.offsetHeight - edge - mark.offsetHeight - 6;
    mark.style.left = left + 'px';
    mark.style.top = top + 'px';
    mark.style.opacity = style.opacity;
    mark.style.display = img.offsetWidth > 40 ? '' : 'none';
  }

  function note() {
    var p = document.createElement('p');
    p.className = 'second-credit';
    p.style.cssText = 'margin:0;font:400 14px/1.5 Figtree,sans-serif;color:#FAF2EB;text-align:center';
    p.innerHTML = '* Photographed as second photographer for ' +
      '<a href="https://www.eloradanenphoto.com/" target="_blank" rel="noopener" style="color:#FAF2EB;text-decoration:underline">@EloraDanenPhoto</a>, lead photographer.';
    return p;
  }

  function addNotes() {
    var spots = [];
    document.querySelectorAll('footer').forEach(function (f) {
      if (f.querySelector('img[src*="location-cream"]')) spots.push(f);
    });
    // the full-screen gallery on the portfolio page has its own closing block
    document.querySelectorAll('button').forEach(function (b) {
      if (/start planning/i.test(b.textContent) && b.parentElement.querySelector('img[src*="mark-cream"]')) spots.push(b.parentElement);
    });
    spots.forEach(function (s) {
      if (!s.querySelector('.second-credit')) s.appendChild(note());
    });
  }

  function update() {
    document.querySelectorAll('img').forEach(function (img) {
      if (MATCH.test(img.getAttribute('src') || '') && !marks.has(img)) {
        var m = document.createElement('span');
        m.className = 'second-mark';
        m.textContent = '*';
        m.setAttribute('aria-hidden', 'true');
        m.style.cssText = 'position:absolute;z-index:2;pointer-events:none;width:16px;height:22px;text-align:center;' +
          'font:400 30px/30px Georgia,serif;color:#FAF2EB;text-shadow:0 0 4px rgba(40,24,17,.85),0 1px 2px rgba(40,24,17,.9)';
        marks.set(img, m);
      }
    });
    marks.forEach(function (mark, img) {
      // the lightbox reuses one <img>, so drop the mark when its photo changes
      if (!img.isConnected || !MATCH.test(img.getAttribute('src') || '')) {
        mark.remove();
        marks.delete(img);
      } else {
        place(img, mark);
      }
    });
    addNotes();
  }

  update();
  setInterval(update, 250);
  window.addEventListener('resize', update);
})();
