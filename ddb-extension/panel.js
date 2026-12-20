// Bridge between the D&D Beyond page and the Grand Forge player page.
var DEF = 'https://grandforge.grandforge-dndforge.workers.dev/Player.html';
var url = localStorage.getItem('gfUrl') || DEF;
// The old GitHub site is gone: move anyone still pointing at it to the new address.
if (url.indexOf('creeperx11.github.io/dnd-forge') >= 0) { url = DEF; localStorage.setItem('gfUrl', url); }
var f = document.getElementById('f'), inp = document.getElementById('url');
function load() { f.src = url + (url.indexOf('?') < 0 ? '?' : '&') + 'ddb=1&v=' + Date.now(); inp.value = url; }
load();
document.getElementById('gear').onclick = function () { document.getElementById('bar').classList.toggle('open'); };
document.getElementById('save').onclick = function () {
  var v = inp.value.trim(); if (!/^https:\/\//.test(v)) { inp.value = url; return; }
  url = v; localStorage.setItem('gfUrl', url); document.getElementById('bar').classList.remove('open'); load();
};
window.addEventListener('message', function (e) {
  var m = e.data; if (!m || !m.gfddb) return;
  if (e.source === parent) { try { f.contentWindow.postMessage(m, '*'); } catch (x) {} }
  else if (e.source === f.contentWindow) { try { parent.postMessage(m, '*'); } catch (x) {} }
});
