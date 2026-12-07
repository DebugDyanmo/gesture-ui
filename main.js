/** @type {HTMLVideoElement | null} */
const video = /** @type {HTMLVideoElement} */ (document.getElementById('video'));

/** @type {HTMLCanvasElement | null} */
const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('overlay'));

if (!video || !canvas) {
  throw new Error('Required video or canvas element not found');
}

const ctx = canvas.getContext('2d');

if (!ctx) {
  throw new Error('Unable to initialize canvas context');
}
const context = ctx;
const canvasElement = /** @type {HTMLCanvasElement} */ (canvas);

function resize() { canvasElement.width = innerWidth; canvasElement.height = innerHeight; }
resize();
addEventListener('resize', resize);

// Mirror x so movement feels natural, like a mirror
/**
 * @param {{ x: number, y: number }} p
 */
const toScreen = (p) => ({
  x: (1 - p.x) * canvasElement.width,
  y: p.y * canvasElement.height
});

/**
 * @param {Landmark[][]} hands
 */
function draw(hands) {
  context.clearRect(0, 0, canvasElement.width, canvasElement.height);
  context.strokeStyle = context.fillStyle = '#00e5ff';
  context.shadowColor = '#00e5ff';
  context.shadowBlur = 15;
  context.lineWidth = 2;

  for (const lm of hands) {
    for (const [a, b] of HAND_CONNECTIONS) {
      const p1 = toScreen(lm[a]), p2 = toScreen(lm[b]);
      context.beginPath(); context.moveTo(p1.x, p1.y); context.lineTo(p2.x, p2.y); context.stroke();
    }
    for (const point of lm) {
      const p = toScreen(point);
      context.beginPath(); context.arc(p.x, p.y, 4, 0, Math.PI * 2); context.fill();
    }
  }
}

/** @type {HTMLElement[]} */
/** @type {HTMLElement[]} */
const panels = /** @type {HTMLElement[]} */ ([...document.querySelectorAll('.panel')]);
/** @type {HTMLElement | null} */
let held = null;
let offset = { x: 0, y: 0 };
/**
 * @param {Landmark[]} lm
 */
function handlePinch(lm) {
  const thumb = lm[4], index = lm[8];
  const pinching = Math.hypot(thumb.x - index.x, thumb.y - index.y) < 0.05;
  const pt = toScreen({ x: (thumb.x + index.x) / 2, y: (thumb.y + index.y) / 2 });

  if (pinching && !held) {
    held = panels.find((p) => {
      const r = p.getBoundingClientRect();
      return pt.x > r.left && pt.x < r.right && pt.y > r.top && pt.y < r.bottom;
    }) || null;
    if (held) {
      const r = held.getBoundingClientRect();
      offset = { x: pt.x - r.left, y: pt.y - r.top };
      held.classList.add('grabbed');
    }
  } else if (pinching && held) {
    held.style.left = `${pt.x - offset.x}px`;
    held.style.top = `${pt.y - offset.y}px`;
  } else if (!pinching && held) {
    held.classList.remove('grabbed');
    held = null;
  }
}

const hands = new Hands({
  locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${f}`,
});
hands.setOptions({
  maxNumHands: 2,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.6,
});
hands.onResults((r) => {
  const found = r.multiHandLandmarks || [];
  draw(found);
  if (found.length) handlePinch(found[0]);
  else if (held) { held.classList.remove('grabbed'); held = null; }
});

new Camera(video, {
  onFrame: async () => { await hands.send({ image: video }); },
  width: 1280,
  height: 720,
}).start();
