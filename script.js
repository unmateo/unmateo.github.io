const PALETTE = ['#E30613', '#FFFFFF', '#000000'];
const stage = document.querySelector('#stage');
const logo = document.querySelector('#dvd');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const state = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  width: 0,
  height: 0,
  maxX: 0,
  maxY: 0,
  colorIndex: 0,
};
let previousTime = null;
let frameId = null;

function resize() {
  const relativeX = state.maxX > 0 ? state.x / state.maxX : 0.5;
  const relativeY = state.maxY > 0 ? state.y / state.maxY : 0.5;
  const bounds = stage.getBoundingClientRect();
  const speed = Math.max(bounds.width, bounds.height) / 7.5;
  state.width = Math.min(bounds.width < 768 ? bounds.width * 0.4 : bounds.width / 3.8, bounds.height * 394 / 180);
  state.height = state.width * 180 / 394;
  state.maxX = Math.max(0, bounds.width - state.width);
  state.maxY = Math.max(0, bounds.height - state.height);
  state.x = Math.min(state.maxX, Math.max(0, relativeX * state.maxX));
  state.y = Math.min(state.maxY, Math.max(0, relativeY * state.maxY));
  state.vx = (state.vx < 0 ? -1 : 1) * speed;
  state.vy = (state.vy < 0 ? -1 : 1) * speed;
  if (reducedMotion.matches) {
    state.x = state.maxX / 2;
    state.y = state.maxY / 2;
    state.colorIndex = 0;
  }
  previousTime = null;
  paint();
}

function advance(seconds) {
  while (seconds > 0) {
    const timeX = state.maxX > 0 ? (state.vx > 0 ? state.maxX - state.x : -state.x) / state.vx : Infinity;
    const timeY = state.maxY > 0 ? (state.vy > 0 ? state.maxY - state.y : -state.y) / state.vy : Infinity;
    const impactTime = Math.min(timeX, timeY);
    const step = Math.min(seconds, impactTime);
    if (state.maxX > 0) state.x += state.vx * step;
    if (state.maxY > 0) state.y += state.vy * step;
    seconds -= step;
    if (impactTime > step) break;
    if (Math.abs(timeX - impactTime) < 1e-9) {
      state.x = state.vx > 0 ? state.maxX : 0;
      state.vx = -state.vx;
    }
    if (Math.abs(timeY - impactTime) < 1e-9) {
      state.y = state.vy > 0 ? state.maxY : 0;
      state.vy = -state.vy;
    }
    state.colorIndex = (state.colorIndex + 1) % PALETTE.length;
  }
}

function paint() {
  logo.style.width = `${state.width}px`;
  logo.style.left = '0';
  logo.style.top = '0';
  logo.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
  logo.style.color = PALETTE[state.colorIndex];
  logo.classList.toggle('is-black', state.colorIndex === 2);
}

function frame(timestamp) {
  if (previousTime !== null) advance((timestamp - previousTime) / 1000);
  previousTime = timestamp;
  paint();
  frameId = requestAnimationFrame(frame);
}

function syncAnimation() {
  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  previousTime = null;
  if (reducedMotion.matches) resize();
  if (!reducedMotion.matches && !document.hidden) frameId = requestAnimationFrame(frame);
}

async function retireLegacyPwa() {
  const cleanupKey = 'unmateo-dvd-pwa-cleanup-v1';
  try {
    if (localStorage.getItem(cleanupKey)) return;
  } catch {}
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map((name) => caches.delete(name)));
    }
    try {
      localStorage.setItem(cleanupKey, 'done');
    } catch {}
  } catch {}
}

window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', syncAnimation);
reducedMotion.addEventListener('change', syncAnimation);
resize();
syncAnimation();
retireLegacyPwa();
