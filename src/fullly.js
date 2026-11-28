'use strict';
// Full-window lyrics: the same lyrics view as the "Текст" tab, moved into an overlay that covers the whole window.
// The #lyrics element itself is re-parented, so syncing, word fill and click-to-seek keep working unchanged.

const flEl = $('#fl'), flHost = $('#flHost');
const isFull = () => document.body.classList.contains('fl-open');

function openFull() {
  if (isFull()) return;
  flHost.append(lyBox);
  document.body.classList.add('fl-open');
  Lyr.lastWheel = 0;
  requestAnimationFrame(() => { if (Lyr.idx >= 0) lySetActive(Lyr.idx); }); // re-centre the current line in the new size
}
function closeFull() {
  if (!isFull()) return;
  document.body.classList.remove('fl-open');
  $('.p-lyrics').prepend(lyBox);
  requestAnimationFrame(() => { if (Lyr.idx >= 0) lySetActive(Lyr.idx); });
}

$('#lyFull').onclick = openFull;
$('#flClose').onclick = closeFull;
addEventListener('keydown', (e) => { if (e.key === 'Escape' && isFull() && !document.querySelector('.modal, .ctxmenu')) closeFull(); });
