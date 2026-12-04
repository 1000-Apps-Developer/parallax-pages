import P from './parallax.properties.generated.js';

const DUR = P['coin_flip-coin-flip_duration'];
const NAMES = { heads: P['coin_flip-coin-heads_label'], tails: P['coin_flip-coin-tails_label'] };
const COLORS = { heads: P['coin_flip-coin-heads_color'], tails: P['coin_flip-coin-tails_color'] };
const $ = (id) => document.getElementById(id);
const coin = $('coin'), flipBtn = $('flip'), panel = $('panel'), toggle = $('toggle');
let history = [], angle = 0, flipping = false;

coin.style.setProperty('--dur', DUR + 'ms');
coin.style.transition = `transform ${DUR}ms cubic-bezier(.2,.7,.3,1)`;
for (const [id, side] of [['front', 'heads'], ['back', 'tails']]) {
  $(id).textContent = NAMES[side];
  $(id).style.background = COLORS[side];
}

function render() {
  $('count').textContent = history.length;
  const h = history.filter((r) => r === 'heads').length;
  $('stats').textContent = history.length ? `${NAMES.heads}: ${h} · ${NAMES.tails}: ${history.length - h}` : '';
  const list = $('list');
  list.replaceChildren();
  if (!history.length) {
    const li = document.createElement('li');
    li.className = 'empty'; li.textContent = 'No flips yet.';
    list.style.listStyle = 'none'; list.append(li); return;
  }
  list.style.listStyle = '';
  [...history].reverse().forEach((r) => {
    const li = document.createElement('li'); li.textContent = NAMES[r]; list.append(li);
  });
}

function setOpen(open) {
  panel.hidden = !open;
  toggle.setAttribute('aria-expanded', open);
  $('chev').textContent = open ? '▾' : '▸';
}

flipBtn.addEventListener('click', () => {
  if (flipping) return;
  flipping = true; flipBtn.disabled = true;
  const result = Math.random() < 0.5 ? 'heads' : 'tails';
  const base = Math.ceil(angle / 360) * 360 + 360 * 5;
  angle = base + (result === 'tails' ? 180 : 0);
  coin.classList.add('flipping');
  coin.style.transform = `rotateY(${angle}deg)`;
  $('result').textContent = 'Flipping…';
  setTimeout(() => {
    coin.classList.remove('flipping');
    history.push(result);
    $('result').textContent = NAMES[result] + '!';
    render();
    flipping = false; flipBtn.disabled = false;
  }, DUR);
});

$('reset').addEventListener('click', () => {
  if (flipping) return;
  history = []; $('result').textContent = 'History cleared.'; render();
});
toggle.addEventListener('click', () => setOpen(panel.hidden));

setOpen(P['coin_flip-history_panel-open_by_default']);
render();
