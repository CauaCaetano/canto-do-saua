// O sauá pula até a parada tocada e a foto troca.
const c = document.querySelector('.u-capa');
if (c) { const bs = [...c.querySelectorAll('.u-pontos button')], fs = [...c.querySelectorAll('.u-f')], m = c.querySelector('.u-mac'), f = c.querySelector('.u-fala'); bs.forEach((b, i) => b.addEventListener('click', () => { c.style.setProperty('--i', i); m.classList.remove('pula'); void m.offsetWidth; m.classList.add('pula'); bs.forEach(x => x.setAttribute('aria-pressed', x === b)); fs.forEach((x, n) => x.classList.toggle('on', n === i)); f.textContent = b.dataset.p; })); }
