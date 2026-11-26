// Small canvas chart helpers. Each draws from plain data arrays and needs no library.

const COLORS = {
  red: '#b23a2e',
  teal: '#14635d',
  gold: '#c08a2d',
  slate: '#5b6b7f',
  grid: '#e7e2d6',
  axis: '#9aa3b2',
  text: '#4a5568',
};

function setupCanvas(canvas, cssHeight) {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(cssHeight * ratio);
  canvas.style.height = cssHeight + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  ctx.font = '12px "Segoe UI", Arial, sans-serif';
  return { ctx, width, height: cssHeight };
}

function niceMax(value) {
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const unit = value / pow;
  if (unit <= 1) return pow;
  if (unit <= 2) return 2 * pow;
  if (unit <= 5) return 5 * pow;
  return 10 * pow;
}

function drawAxes(ctx, plot, yMin, yMax, yFormat) {
  ctx.strokeStyle = COLORS.grid;
  ctx.fillStyle = COLORS.text;
  ctx.lineWidth = 1;
  const steps = 4;
  for (let i = 0; i <= steps; i++) {
    const y = plot.bottom - (plot.height * i) / steps;
    ctx.beginPath();
    ctx.moveTo(plot.left, y);
    ctx.lineTo(plot.right, y);
    ctx.stroke();
    const label = yFormat(yMin + ((yMax - yMin) * i) / steps);
    ctx.textAlign = 'right';
    ctx.fillText(label, plot.left - 8, y + 4);
  }
  ctx.strokeStyle = COLORS.axis;
  ctx.beginPath();
  ctx.moveTo(plot.left, plot.top);
  ctx.lineTo(plot.left, plot.bottom);
  ctx.lineTo(plot.right, plot.bottom);
  ctx.stroke();
}

function xLabels(ctx, plot, labels) {
  ctx.fillStyle = COLORS.text;
  ctx.textAlign = 'center';
  const step = plot.width / labels.length;
  labels.forEach((label, i) => {
    if (labels.length > 8 && i % 2 === 1) return;
    ctx.fillText(String(label), plot.left + step * (i + 0.5), plot.bottom + 18);
  });
}

export function lineChart(canvas, points, options) {
  const { ctx, width, height } = setupCanvas(canvas, options.height || 260);
  const plot = { left: 56, right: width - 14, top: 14, bottom: height - 30 };
  plot.width = plot.right - plot.left;
  plot.height = plot.bottom - plot.top;
  const values = points.map((p) => p.value);
  const yMin = options.yMin ?? 0;
  const yMax = yMin + niceMax((Math.max(...values) - yMin) * 1.15);
  drawAxes(ctx, plot, yMin, yMax, options.yFormat || ((v) => String(Math.round(v))));
  xLabels(ctx, plot, points.map((p) => p.label));

  const xAt = (i) => plot.left + (plot.width * i) / Math.max(1, points.length - 1);
  const yAt = (v) => plot.bottom - (plot.height * (v - yMin)) / (yMax - yMin);

  ctx.strokeStyle = options.color || COLORS.red;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();

  ctx.fillStyle = options.color || COLORS.red;
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  const last = points[points.length - 1];
  ctx.fillStyle = COLORS.text;
  ctx.textAlign = 'right';
  ctx.fillText(options.valueFormat(last.value), plot.right, yAt(last.value) - 10);
}

export function barChart(canvas, bars, options) {
  const { ctx, width, height } = setupCanvas(canvas, options.height || 280);
  const plot = { left: 56, right: width - 14, top: 14, bottom: height - 30 };
  plot.width = plot.right - plot.left;
  plot.height = plot.bottom - plot.top;
  const yMax = niceMax(Math.max(...bars.map((b) => b.value)) * 1.1);
  drawAxes(ctx, plot, 0, yMax, options.yFormat || ((v) => String(Math.round(v))));
  xLabels(ctx, plot, bars.map((b) => b.label));

  const step = plot.width / bars.length;
  const barWidth = Math.min(46, step * 0.62);
  bars.forEach((bar, i) => {
    const h = (plot.height * bar.value) / yMax;
    const x = plot.left + step * i + (step - barWidth) / 2;
    ctx.fillStyle = bar.color || options.color || COLORS.teal;
    ctx.fillRect(x, plot.bottom - h, barWidth, h);
    if (options.showValues) {
      ctx.fillStyle = COLORS.text;
      ctx.textAlign = 'center';
      ctx.fillText(options.valueFormat(bar.value), x + barWidth / 2, plot.bottom - h - 6);
    }
  });
}

export function groupedBars(canvas, groups, series, options) {
  const { ctx, width, height } = setupCanvas(canvas, options.height || 280);
  const plot = { left: 56, right: width - 14, top: 26, bottom: height - 30 };
  plot.width = plot.right - plot.left;
  plot.height = plot.bottom - plot.top;
  const all = groups.flatMap((g) => series.map((s) => g[s.key]));
  const yMax = niceMax(Math.max(...all) * 1.1);
  drawAxes(ctx, plot, 0, yMax, options.yFormat || ((v) => String(Math.round(v))));
  xLabels(ctx, plot, groups.map((g) => g.label));

  const step = plot.width / groups.length;
  const barWidth = Math.min(20, (step * 0.7) / series.length);
  groups.forEach((group, gi) => {
    series.forEach((s, si) => {
      const value = group[s.key];
      const h = (plot.height * value) / yMax;
      const x = plot.left + step * gi + step / 2 + (si - series.length / 2) * barWidth;
      ctx.fillStyle = s.color;
      ctx.fillRect(x, plot.bottom - h, barWidth - 2, h);
    });
  });

  let legendX = plot.left;
  series.forEach((s) => {
    ctx.fillStyle = s.color;
    ctx.fillRect(legendX, 6, 12, 12);
    ctx.fillStyle = COLORS.text;
    ctx.textAlign = 'left';
    ctx.fillText(s.name, legendX + 17, 16);
    legendX += 17 + ctx.measureText(s.name).width + 18;
  });
}

export function donutChart(canvas, slices, options) {
  const { ctx, width, height } = setupCanvas(canvas, options.height || 240);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const cx = Math.min(width * 0.32, 170);
  const cy = height / 2;
  const radius = Math.min(cy - 16, 92);
  const inner = radius * 0.58;
  const palette = [COLORS.red, COLORS.teal, COLORS.gold, COLORS.slate];

  let angle = -Math.PI / 2;
  slices.forEach((slice, i) => {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.arc(cx, cy, inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = palette[i % palette.length];
    ctx.fill();
    angle += sweep;
  });

  ctx.fillStyle = COLORS.text;
  ctx.textAlign = 'center';
  ctx.fillText(options.centerTop || '', cx, cy - 2);
  ctx.fillText(options.centerBottom || '', cx, cy + 16);

  let legendY = cy - slices.length * 13;
  slices.forEach((slice, i) => {
    const x = cx + radius + 26;
    ctx.fillStyle = palette[i % palette.length];
    ctx.fillRect(x, legendY, 12, 12);
    ctx.fillStyle = COLORS.text;
    ctx.textAlign = 'left';
    const share = ((slice.value / total) * 100).toFixed(1);
    ctx.fillText(`${slice.name} — ${share}%`, x + 18, legendY + 11);
    legendY += 26;
  });
}
