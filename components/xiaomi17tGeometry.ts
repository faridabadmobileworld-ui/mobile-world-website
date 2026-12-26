// Xiaomi India /in/product/xiaomi-17t/specs/ and the existing official colour
// reference inform this illustration. Only the overall dimensions are measured.
// The camera relief, edge details, colours and wallpaper are interpretive.
export const finishes = {
  Violet: { high: '#ffedf7', mid: '#c9acc7', low: '#6e5770', shade: '#3e263f' },
  Blue:   { high: '#edf7ff', mid: '#a7c5e5', low: '#4e6c95', shade: '#203757' },
  Black:  { high: '#7a7880', mid: '#373841', low: '#16161b', shade: '#06070a' },
};

export type Finish = keyof typeof finishes;
type Paint = string | CanvasGradient;

const width = 75.2;
const height = 157.6;
const depth = 8.17;
const half = depth / 2;
const radius = 11.3;
const twoPi = Math.PI * 2;

/**
 * Orthographic turntable. A point (x,y,z) projects to (x cos θ + z sin θ, y).
 * Project each solid's swept outline and its exposed face separately. Unlike
 * flipping a picture, the keys, frame and camera deck still have depth at 90°.
 */
export function drawXiaomi17T(ctx: CanvasRenderingContext2D, degrees: number, finish: Finish) {
  const theta = degrees * Math.PI / 180;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  const face = Math.abs(cos);
  const flank = Math.abs(sin);
  const color = finishes[finish];
  const { high, mid, low, shade } = color;
  const { canvas } = ctx;
  const scale = Math.min(canvas.height / 187, canvas.width / 107);
  ctx.resetTransform();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.translate(canvas.width / 2, canvas.height * 0.483);
  ctx.scale(scale, scale);

  function ramp(g: CanvasGradient, colors: string[]) {
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  }
  function linear(x: number, y: number, endX: number, endY: number, ...colors: string[]) {
    return ramp(ctx.createLinearGradient(x, y, endX, endY), colors);
  }
  function glow(x: number, y: number, r: number, ...colors: string[]) {
    return ramp(ctx.createRadialGradient(x, y, 0, x, y, r), colors);
  }
  function disk(x: number, y: number, r: number, fill: Paint) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, twoPi);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  // All primitives are centred in mm. A projected 3D fillet has elliptical ends.
  function rect(x: number, y: number, w: number, h: number, r: number, fill: Paint, rx = r) {
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, { x: rx, y: r });
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function metal(top: number, bottom: number) {
    const g = ctx.createLinearGradient(0, top, 0, bottom);
    const colors: [number, string][] = [
      [0, high], [.014, low], [.036, '#f8eff7'], [.075, low],
      [.19, mid], [.53 + sin * .17, high], [.78, low], [.935, shade],
      [.965, low], [.988, high], [1, shade],
    ];
    colors.forEach(([stop, c]) => g.addColorStop(stop, c));
    return g;
  }

  function lens(x: number, y: number, kind: 'glass' | 'periscope' | 'sensor') {
    ctx.save();
    ctx.translate(x, y);
    disk(0, 0, 8.64, linear(-5, -7, 4, 7, low, '#010207', '#fbfbff'));
    disk(0, 0, 8.38, linear(-4, -8, 3, 8, '#0b0b11', '#1d1d25', '#050509', '#101117'));
    disk(0, 0, 7.95, glow(0, -2, 10, '#191922', '#07070b', '#0f1015'));
    if (kind === 'sensor') {
      disk(0, -3.4, 1.32, '#181821');
      disk(0, 3.4, 1.32, '#111117');
      disk(0, 0, 1.55, linear(0, -1.55, 1, 1.55, '#181820', '#43434d', '#111116'));
    } else {
      if (kind === 'periscope') {
        rect(0, 0, 7.7, 7.2, .9, linear(0, -3.4, 0, 3.4, '#545259', '#05060e', '#373335'));
        rect(0, 0, 7.2, 6.7, .65, '#05050a');
        ctx.clip();
      }
      disk(0, 0, 4.35, glow(0, 0, 4.4, '#181527', '#2e2e3b', '#050508', '#27252f'));
      disk(0, 0, 3.45, glow(-1, -1.6, 5.4, '#8679ac', '#23273c', '#06060e', '#141525'));
      disk(0, 0, 2.16, glow(.35, -.1, 2.8, '#010008', '#050514', '#62598b'));
      disk(1.45 + sin * .65, -1.25, 1.1, glow(1.55 + sin * .65, -1.5, 1, '#f9f8ff', '#878fd6', '#7186c400'));
      disk(-1.1, 1.54, .45, '#7684bb');
    }
    disk(0, 0, 8.1, linear(-8 + sin * 7, -4, 4 + sin * 7, 8, '#dad9ee30', '#30294403', '#e9edf116'));
    ctx.restore();
  }

  function cameraDeck() {
    const x = -13.9 * cos;
    const y = -54.6;
    const bump = 3.25;
    const w = 39.55;
    const center = x + (half + bump / 2) * sin;
    rect(center, y, w * face + bump * flank, w, 10.6, metal(y - w / 2, y + w / 2), 10.6 * face);
    if (cos < .005) return;
    ctx.save();
    ctx.translate(x + (half + bump) * sin, y);
    ctx.scale(cos, 1);
    rect(0, 0, w, w, 10.6, linear(-19, -19, 20, 17, high, '#fff', low, mid, high));
    rect(0, 0, w - .6, w - .6, 10.35, linear(-10, -23, 17, 24, high, mid, high, mid));
    lens(-9.4, -9.4, 'glass');
    lens(9.4, -9.4, 'glass');
    lens(-9.4, 9.4, 'periscope');
    lens(9.4, 9.4, 'sensor');
    ctx.rotate(-Math.PI / 2);
    ctx.font = 'bold 2.3px Arial, sans-serif';
    ctx.fillStyle = finish === 'Black' ? '#1b1b21' : low;
    ctx.textAlign = 'center';
    ctx.fillText('LEICA', 0, .6);
    ctx.restore();
  }

  function rear() {
    rect(0, 0, width - 1, height - 1, radius - .4, linear(-23, -82, 16, 84, high, mid, low));
    ctx.save();
    ctx.clip();
    // Softbox reflection moves across the glass as the model turns.
    ctx.fillStyle = glow(-18 + sin * 66, -52, 107, '#ffffff5a', '#ffffff10', '#ffffff00');
    ctx.fillRect(-38, -79, 76, 158);
    ctx.fillStyle = shade + '70';
    ctx.font = '600 4.4px Arial, sans-serif';
    ctx.translate(-24.8, 53);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('xiaomi', -7.3, 0);
    ctx.restore();

    rect(10.7, -54.6, 2.28, 7.8, 1.14, linear(10, -58.5, 11, -51, low, high, low));
    rect(10.7, -54.6, 1.91, 7.3, .95, '#fff6eb');
    for (const yi of [-56.9, -54.6, -52.3]) disk(10.7, yi, .8, '#ecdcb8');
    for (let i = 6; i > 0; i--) {
      rect(-13.3, -53.6, 39.55 + i * .57, 39.55 + i * .57, 10.6 + i * .285, '#261a390b');
    }
  }

  function front() {
    rect(0, 0, width - .65, height - .65, radius - .35, '#08080b');
    ctx.save();
    rect(0, 0, width - 3.8, height - 3.8, radius - 1.85, linear(-35, -75, 35, 73, '#ffe7df', '#e8b6ba', '#6b3c51'));
    ctx.clip();
    // Original abstract folded ribbon, not the device's lock screen.
    ctx.beginPath();
    ctx.moveTo(-43, -49);
    ctx.bezierCurveTo(33, -36, 20, 55, 47, 83);
    ctx.lineTo(-45, 83);
    ctx.fillStyle = linear(-22, -49, -8, 54, '#db989b', '#4a2234', '#e0adaf', '#f7d7cd');
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-40, -31);
    ctx.bezierCurveTo(23, -12, -17, 46, -30, 80);
    ctx.lineTo(-43, 80);
    ctx.fillStyle = linear(-31, 36, 8, 49, '#ac6c7d', '#713f53', '#ffd4ca');
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-39, -48);
    ctx.bezierCurveTo(24, -41, 39, 13, 40, 78);
    ctx.lineTo(13, 78);
    ctx.bezierCurveTo(23, -9, -5, -36, -39, -48);
    ctx.fillStyle = linear(0, -39, 25, 32, '#f9d6cc', '#fff5e8', '#dd959a', '#4f2a42');
    ctx.fill();
    ctx.fillStyle = linear(-27 + sin * 60, -1, 23 + sin * 60, 12, '#ffffff00', '#ffffff20', '#ffffff00');
    ctx.fillRect(-38, -79, 76, 158);
    ctx.restore();
    disk(0, -69.9, 2, '#0c0c10');
    disk(0, -69.9, 1.35, glow(.6, -70.4, 1.6, '#505980', '#0b0b10', '#010108'));
  }

  const projectedWidth = width * face + depth * flank;
  ctx.save();
  ctx.translate(0, 84);
  ctx.scale(1, .15);
  disk(0, 0, projectedWidth * .6 + 12, glow(0, 0, projectedWidth * .6 + 12, '#02020b99', '#070a1428', '#070a1400'));
  ctx.restore();

  // Draw back-facing relief first. The chassis occludes it when turned around.
  if (cos < 0) cameraDeck();
  rect(0, 0, projectedWidth, height, radius, metal(-height / 2, height / 2), radius * face);
  if (sin > .001) {
    const keyX = -width * cos / 2;
    for (const [y, size] of [[-30, 22.5], [-8, 11.4]]) {
      const w = 3.45 * sin + .8 * face;
      rect(keyX - .22 * cos, y, w, size, 1.8, shade, w / 2);
      rect(keyX - .4 * cos, y - .15, w * .86, size - .5, 1.6, metal(y - size / 2, y + size / 2), w * .43);
    }
  }
  if (face > .005) {
    ctx.save();
    ctx.translate((cos >= 0 ? half : -half) * sin, 0);
    ctx.scale(face, 1);
    rect(0, 0, width, height, radius, linear(-38, -71, 34, 70, high, shade, high, shade));
    if (cos > 0) rear();
    else front();
    ctx.restore();
  }
  if (cos >= 0) cameraDeck();
}
