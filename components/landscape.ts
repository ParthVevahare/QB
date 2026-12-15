// Coordinates follow the two bundled 1280 × 427 illustrations.
const W = 1280,
  H = 427;
function buffer(w = W, h = H) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d")!;
}

function separate(image: HTMLImageElement, night: boolean) {
  const land = buffer(),
    disc = buffer(240, 160),
    pine = buffer(164, 350),
    water = buffer(720, 108);
  land.drawImage(image, 0, 0);
  // Only cut the sky above the painted ridgeline. The peaks occlude the moving disc.
  const edge = night
    ? [
        [690, 154],
        [713, 138],
        [725, 123],
        [742, 130],
        [787, 83],
        [801, 90],
        [836, 53],
        [880, 90],
        [886, 87],
        [908, 105],
      ]
    : [
        [688, 151],
        [720, 123],
        [736, 131],
        [783, 88],
        [794, 96],
        [833, 53],
        [876, 93],
        [883, 88],
        [907, 109],
      ];
  const patch = land.getImageData(680, 0, 240, 160);
  const pixels = patch.data;
  const fixed = land.getImageData(680, 0, 240, 160);
  for (let x = 0; x < 240; x++) {
    const i = edge.findIndex(([a]) => a > x + 680);
    if (i < 1) {
      for (let y = 0; y < 160; y++) pixels[(y * 240 + x) * 4 + 3] = 0;
      continue;
    }
    const [a, b] = edge[i - 1],
      [c, d] = edge[i];
    const line = b + ((d - b) * (x + 680 - a)) / (c - a);
    for (let y = 0; y < 160; y++) {
      const j = (y * 240 + x) * 4;
      const skyColor = night
        ? pixels[j + 1] > pixels[j + 2] + 3
        : pixels[j] > 235 && pixels[j + 2] < 150;
      if (y > line + 4 || (y >= line - 4 && !skyColor)) pixels[j + 3] = 0;
      else fixed.data[j + 3] = 0;
    }
  }
  disc.putImageData(patch, 0, 0);
  land.putImageData(fixed, 680, 0);

  // Separate the front fir down to its roots. Blend the edges into the forest.
  const left = night ? 1128 : 1116;
  pine.drawImage(image, -left, 0);
  pine.globalCompositeOperation = "destination-in";
  const fade = pine.createLinearGradient(0, 0, 164, 0);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(0.2, "black");
  fade.addColorStop(0.8, "black");
  fade.addColorStop(1, "transparent");
  pine.fillStyle = fade;
  pine.fillRect(0, 0, 164, 350);
  land.clearRect(left + 30, 0, 102, 153);
  // Restrict reflections to water, excluding snow, trees and the transparent margin.
  water.drawImage(image, -220, -310);
  const mask = water.getImageData(0, 0, 720, 108);
  for (let j = 0; j < mask.data.length; j += 4) {
    const [r, g, b] = [mask.data[j], mask.data[j + 1], mask.data[j + 2]];
    if (g < r + 12 || g < b + 5) mask.data[j + 3] = 0;
  }
  water.putImageData(mask, 0, 0);
  return { land, disc, pine, left, water };
}

function painter(
  image: HTMLImageElement,
  night: boolean,
  ctx: CanvasRenderingContext2D,
) {
  const { land, disc, pine, left, water } = separate(image, night);
  // Streamlines from the far valley through both bends to the foreground.
  const current = new Path2D(
    "M 765 316 C 968 320 697 329 788 334 C 848 340 569 351 711 360 C 879 371 919 383 769 392 Q 520 407 250 422",
  );
  const flow = buffer(720, 108);
  const flakes = Array.from({ length: 112 }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.65 + ((i * 37) % 17) / 11,
    speed: 12 + ((i * 23) % 29),
  }));
  // Neighbouring groves respond a little later and with shorter travel.
  const groves = [
    [269, 246, 120, 112],
    [1014, 180, 104, 187],
    [140, 275, 113, 82],
  ].map(([x, y, width, height]) => {
    const art = buffer(width, height);
    art.drawImage(image, -x, -y);
    const fade = art.createLinearGradient(0, 0, width, 0);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(0.24, "black");
    fade.addColorStop(0.78, "black");
    fade.addColorStop(1, "transparent");
    art.globalCompositeOperation = "destination-in";
    art.fillStyle = fade;
    art.fillRect(0, 0, width, height);
    return { art, x, y, height };
  });
  return (t: number) => {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(disc.canvas, 680, 19 - 19 * Math.cos(t * 0.47));
    ctx.drawImage(land.canvas, 0, 0);
    // Wind bends the crown farther than the lower branches.
    const wind = Math.sin(t * 1.33) + 0.32 * Math.sin(t * 2.39 + 0.4);
    ctx.save();
    ctx.transform(1, 0, -wind * 0.023, 1, left + wind * 0.023 * 350, 0);
    ctx.drawImage(pine.canvas, 0, 0);
    ctx.restore();
    for (const { art, x, y, height } of groves) {
      const bend =
        0.02 * Math.sin(t * 1.33 + x * 0.004) + 0.004 * Math.sin(t * 2.16);
      ctx.save();
      ctx.transform(1, 0, -bend, 1, x + bend * height, y);
      ctx.drawImage(art.canvas, 0, 0);
      ctx.restore();
    }
    flow.clearRect(0, 0, 720, 108);
    flow.save();
    flow.translate(-220, -310);
    flow.lineCap = "round";
    flow.globalCompositeOperation = "lighter";
    for (let i = 0; i < 9; i++) {
      flow.save();
      flow.translate(0, (i - 4) * 1.8 + Math.sin(t * 1.8 + i) * 0.45);
      flow.setLineDash([5 + i * 2, 48 + i * 7, 2 + i, 34 + i * 3]);
      flow.lineDashOffset = -(t * (36 + i * 4) + i * 109);
      flow.lineWidth = 1 + (i % 3) * 0.45;
      flow.strokeStyle = night
        ? "rgba(117,255,236,.45)"
        : "rgba(255,251,191,.55)";
      flow.stroke(current);
      flow.restore();
    }
    flow.restore();
    flow.globalCompositeOperation = "destination-in";
    flow.drawImage(water.canvas, 0, 0);
    flow.globalCompositeOperation = "source-over";
    ctx.drawImage(flow.canvas, 220, 310);
    if (!night) return;
    ctx.fillStyle = "#fff";
    for (const f of flakes) {
      const y = ((f.y + t * f.speed) % (H + 12)) - 6;
      const x = (f.x + 20 * Math.sin(t * 0.62 + f.y) + t * 6 + W) % W;
      ctx.globalAlpha =
        Math.min(1, x / 220, Math.max(0, y / 32)) * (0.3 + 0.21 * f.r);
      ctx.beginPath();
      ctx.arc(x, y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

export function animateLandscape(
  layer: HTMLDivElement,
  canvas: HTMLCanvasElement,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    elapsed = 0,
    previous = 0,
    disposed = false;
  let draw: ((t: number) => void) | undefined;
  let image: HTMLImageElement | undefined;
  const constrained = navigator.hardwareConcurrency <= 4;
  function tick(now: number) {
    if (!previous) previous = now;
    if (!constrained || now - previous >= 32) {
      elapsed += Math.min(64, now - previous) / 1000;
      previous = now;
      draw?.(elapsed);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!disposed && draw && layer.dataset.play === "true" && !reduce.matches)
      frame = requestAnimationFrame(tick);
  }
  function load() {
    draw = undefined;
    layer.removeAttribute("data-painted");
    sync();
    if (image) image.onload = null;
    if (reduce.matches) return;
    const night = root.dataset.theme === "dark";
    const asset = new Image();
    image = asset;
    asset.onload = () => {
      if (disposed || image !== asset) return;
      draw = painter(asset, night, ctx!);
      draw(elapsed);
      layer.dataset.painted = "true";
      sync();
    };
    asset.src = night ? "/winter-night.webp" : "/winter-day.webp";
  }
  const theme = new MutationObserver(load),
    play = new MutationObserver(sync);
  theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  play.observe(layer, { attributes: true, attributeFilter: ["data-play"] });
  reduce.addEventListener("change", load);
  load();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    theme.disconnect();
    play.disconnect();
    reduce.removeEventListener("change", load);
    if (image) image.onload = null;
  };
}
