const canvas = document.querySelector("#hero");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const W = canvas.width, H = canvas.height;
let alpha;

function draw(lx, ly) {
  const out = ctx.createImageData(W, H);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      let color = alpha[i] > 128 ? [255, 255, 255, 255] : null;
      if (Math.hypot(x - lx, y - ly) < 28) {
        let sum = 9 * alpha[i];
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) sum -= alpha[i + dy * W + dx];
        color = sum > 200 ? [242, 193, 78, 255] : [255, 255, 255, 25];
      }
      if (color) out.data.set(color, i * 4);
    }
  }
  ctx.putImageData(out, 0, 0);
}

document.fonts.load('700 46px "Bricolage Grotesque"').finally(() => {
  ctx.font = '700 46px "Bricolage Grotesque", sans-serif';
  ctx.textBaseline = "middle";
  ctx.fillText("Preeti", 2, 26, W);
  ctx.fillText("Mishra", 2, 74, W);
  alpha = ctx.getImageData(0, 0, W, H).data.filter((_, i) => i % 4 === 3);
  draw(170, 50);
});

canvas.addEventListener("pointermove", (e) => {
  if (!alpha) return;
  const box = canvas.getBoundingClientRect();
  draw((e.clientX - box.left) * W / box.width, (e.clientY - box.top) * H / box.height);
});

let hovering = false;
canvas.addEventListener("pointerenter", () => hovering = true);
canvas.addEventListener("pointerleave", () => hovering = false);
canvas.addEventListener("pointercancel", () => hovering = false);

function sweep(time) {
  if (alpha && !hovering) {
    draw(W / 2 + Math.sin(time / 1400) * 70, H / 2 + Math.sin(time / 900) * 28);
  }
  requestAnimationFrame(sweep);
}

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  requestAnimationFrame(sweep);
}