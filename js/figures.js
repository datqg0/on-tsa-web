// Vẽ hình cho câu hỏi bằng SVG: đồ thị hàm số, bảng biến thiên, biểu đồ đường / cột từ số liệu thí nghiệm.
// Hình chỉ là dữ liệu mô tả (kind + tham số) nên giữ được trong ngân hàng câu hỏi và kiểm tra được bằng máy.

const SERIES_COLORS = ['var(--fig-1)', 'var(--fig-2)', 'var(--fig-3)'];
const SERIES_DASH = ['', '7 4', '2 4'];

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const vn = (v) => String(v).replace('.', ',').replace('-', '−');

function svg(w, h, body, label) {
  return `<svg class="fig-svg" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="${esc(label)}">${body}</svg>`;
}

// Đồ thị hàm số trên hệ trục Oxy
function curve(f) {
  const W = 360;
  const H = f.height || 280;
  const pad = 22;
  const [x0, x1] = f.x;
  const [y0, y1] = f.y;
  const X = (x) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const Y = (y) => H - pad - ((y - y0) / (y1 - y0)) * (H - 2 * pad);
  let b = '';
  for (let x = Math.ceil(x0); x <= x1; x += 1) b += `<line class="fig-grid" x1="${X(x)}" y1="${pad}" x2="${X(x)}" y2="${H - pad}"/>`;
  const gy = f.gridY || 1;
  for (let y = Math.ceil(y0 / gy) * gy; y <= y1; y += gy) b += `<line class="fig-grid" x1="${pad}" y1="${Y(y)}" x2="${W - pad}" y2="${Y(y)}"/>`;
  b += `<line class="fig-axis" x1="${pad - 8}" y1="${Y(0)}" x2="${W - 8}" y2="${Y(0)}"/><path class="fig-head" d="M${W - 6} ${Y(0)}l-8 -4v8z"/>`;
  b += `<line class="fig-axis" x1="${X(0)}" y1="${H - pad + 8}" x2="${X(0)}" y2="8"/><path class="fig-head" d="M${X(0)} 6l-4 8h8z"/>`;
  b += `<text x="${W - 14}" y="${Y(0) + 17}" class="fig-it">x</text><text x="${X(0) + 9}" y="17" class="fig-it">y</text><text x="${X(0) - 13}" y="${Y(0) + 15}" class="fig-it">O</text>`;
  const N = 240;
  let d = '';
  let pen = false;
  for (let i = 0; i <= N; i += 1) {
    const x = x0 + ((x1 - x0) * i) / N;
    const y = f.poly ? f.poly.reduce((acc, c) => acc * x + c, 0) : NaN;
    if (y < y0 - 0.02 || y > y1 + 0.02) { pen = false; continue; }
    d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
    pen = true;
  }
  b += `<path class="fig-line" style="stroke:${SERIES_COLORS[0]}" d="${d}"/>`;
  for (const p of f.points || []) {
    if (p.drop !== false) b += `<path class="fig-drop" d="M${X(p.x)} ${Y(0)}V${Y(p.y)}H${X(0)}"/>`;
    b += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.6" style="fill:${SERIES_COLORS[0]}"/>`;
    if (p.y !== 0 && p.x !== 0) b += `<text x="${X(p.x)}" y="${Y(0) + (p.y > 0 ? 16 : -7)}" text-anchor="middle">${vn(p.x)}</text>`;
    if (p.y === 0) b += `<text x="${X(p.x)}" y="${Y(0) + 17}" text-anchor="middle">${vn(p.x)}</text>`;
    if (p.y !== 0) b += `<text x="${X(0) + (p.x > 0 ? -7 : 7)}" y="${Y(p.y) + 4}" text-anchor="${p.x > 0 ? 'end' : 'start'}">${vn(p.y)}</text>`;
  }
  return svg(W, H, b, f.label || 'Đồ thị hàm số');
}

// Bảng biến thiên: x = mốc, d = dấu đạo hàm giữa các mốc, y = giá trị tại mốc
function variation(f) {
  const n = f.xs.length;
  const left = 58;
  const step = Math.min(110, 380 / (n - 1));
  const W = left + step * (n - 1) + 76;
  const H = 176;
  const cx = (i) => left + 38 + i * step;
  let b = `<rect class="fig-box" x="1" y="1" width="${W - 2}" height="${H - 2}"/>`;
  b += `<line class="fig-axis" x1="${left}" y1="1" x2="${left}" y2="${H - 1}"/><line class="fig-axis" x1="1" y1="34" x2="${W - 1}" y2="34"/><line class="fig-axis" x1="1" y1="68" x2="${W - 1}" y2="68"/>`;
  b += `<text x="29" y="23" text-anchor="middle" class="fig-it">x</text><text x="29" y="57" text-anchor="middle" class="fig-it">${esc(f.name || 'f')}′(x)</text><text x="29" y="126" text-anchor="middle" class="fig-it">${esc(f.name || 'f')}(x)</text>`;
  const hi = 92;
  const lo = 160;
  const pos = f.ys.map((_, i) => {
    if (i === 0) return f.ds[0] === '+' ? lo : hi;
    return f.ds[i - 1] === '+' ? hi : lo;
  });
  f.xs.forEach((x, i) => {
    b += `<text x="${cx(i)}" y="23" text-anchor="middle">${esc(vn(x))}</text>`;
    if (i > 0 && i < n - 1) b += `<text x="${cx(i)}" y="57" text-anchor="middle">${f.zero?.[i] ?? '0'}</text>`;
    b += `<text x="${cx(i)}" y="${pos[i] + 1}" text-anchor="middle">${esc(vn(f.ys[i]))}</text>`;
    if (i < n - 1) {
      b += `<text x="${(cx(i) + cx(i + 1)) / 2}" y="57" text-anchor="middle">${f.ds[i] === '+' ? '+' : '−'}</text>`;
      const up = f.ds[i] === '+';
      const xa = cx(i) + 20;
      const xb = cx(i + 1) - 20;
      const ya = up ? lo - 10 : hi + 6;
      const yb = up ? hi + 6 : lo - 12;
      const ang = Math.atan2(yb - ya, xb - xa);
      b += `<line class="fig-axis" x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}"/><path class="fig-head" transform="translate(${xb} ${yb}) rotate(${(ang * 180) / Math.PI})" d="M4 0l-9 -4v8z"/>`;
    }
  });
  return svg(W, H, `<g class="fig-bbt">${b}</g>`, 'Bảng biến thiên');
}

// Biểu đồ đường từ số liệu: series = [{name, pts:[[x,y],...]}]
function lines(f) {
  const W = 440;
  const H = f.height || 270;
  const L = 52;
  const R = 16;
  const T = f.series.length > 1 ? 34 : 16;
  const B = 46;
  const [x0, x1] = f.x;
  const [y0, y1] = f.y;
  const X = (x) => L + ((x - x0) / (x1 - x0)) * (W - L - R);
  const Y = (y) => H - B - ((y - y0) / (y1 - y0)) * (H - T - B);
  let b = '';
  for (let x = x0; x <= x1 + 1e-9; x += f.dx) b += `<line class="fig-grid" x1="${X(x)}" y1="${T}" x2="${X(x)}" y2="${H - B}"/><text x="${X(x)}" y="${H - B + 17}" text-anchor="middle">${vn(+x.toFixed(4))}</text>`;
  for (let y = y0; y <= y1 + 1e-9; y += f.dy) b += `<line class="fig-grid" x1="${L}" y1="${Y(y)}" x2="${W - R}" y2="${Y(y)}"/><text x="${L - 7}" y="${Y(y) + 4}" text-anchor="end">${vn(+y.toFixed(4))}</text>`;
  b += `<line class="fig-axis" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"/><line class="fig-axis" x1="${L}" y1="${Y(Math.max(y0, 0))}" x2="${W - R}" y2="${Y(Math.max(y0, 0))}"/>`;
  f.series.forEach((s, i) => {
    b += `<path class="fig-line" style="stroke:${SERIES_COLORS[i]};stroke-dasharray:${SERIES_DASH[i] || 'none'}" d="${s.pts.map(([x, y], k) => `${k ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join('')}"/>`;
    if (!f.noDots) b += s.pts.map(([x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="3.4" style="fill:${SERIES_COLORS[i]}"/>`).join('');
    if (f.series.length > 1) {
      const lx = L + i * ((W - L - R) / f.series.length);
      b += `<line class="fig-line" style="stroke:${SERIES_COLORS[i]};stroke-dasharray:${SERIES_DASH[i] || 'none'}" x1="${lx}" y1="14" x2="${lx + 24}" y2="14"/><text x="${lx + 30}" y="18">${esc(s.name)}</text>`;
    }
  });
  b += `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" class="fig-lab">${esc(f.xl)}</text><text transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" class="fig-lab">${esc(f.yl)}</text>`;
  return svg(W, H, b, `Biểu đồ ${f.yl} theo ${f.xl}`);
}

// Trục số: hop = [từ, đến] vẽ mũi tên bước đi; range = [a, b, đầu a rỗng?, đầu b rỗng?]
function axis(f) {
  const W = 440; const H = 92; const y = 58;
  const X = (v) => 26 + ((v - f.from) / (f.to - f.from)) * (W - 60);
  let b = `<line class="fig-axis" x1="8" y1="${y}" x2="${W - 10}" y2="${y}"/><path class="fig-head" d="M${W - 6} ${y}l-9 -4v8z"/>`;
  for (let v = f.from; v <= f.to; v += 1) b += `<line class="fig-axis" x1="${X(v)}" y1="${y - 4}" x2="${X(v)}" y2="${y + 4}"/><text x="${X(v)}" y="${y + 22}" text-anchor="middle">${vn(v)}</text>`;
  if (f.hop) {
    const [p, q] = f.hop; const s = p < q ? 1 : -1;
    for (let v = p; v !== q; v += s) b += `<path class="fig-line" style="stroke:${SERIES_COLORS[1]};stroke-width:1.8" d="M${X(v)} ${y - 7}Q${(X(v) + X(v + s)) / 2} ${y - 34} ${X(v + s)} ${y - 7}"/>`;
    b += `<circle cx="${X(p)}" cy="${y}" r="5" style="fill:${SERIES_COLORS[0]}"/><circle cx="${X(q)}" cy="${y}" r="5" style="fill:${SERIES_COLORS[1]}"/>`;
  }
  if (f.range) {
    const [p, q, openP, openQ] = f.range;
    b += `<line x1="${X(p)}" y1="${y}" x2="${X(q)}" y2="${y}" style="stroke:${SERIES_COLORS[0]};stroke-width:5"/>`;
    [[p, openP], [q, openQ]].forEach(([v, open]) => { b += `<circle cx="${X(v)}" cy="${y}" r="6" style="fill:${open ? 'var(--paper)' : SERIES_COLORS[0]};stroke:${SERIES_COLORS[0]};stroke-width:2.4"/>`; });
  }
  return svg(W, H, b, f.hop ? `Trục số, bước từ ${f.hop[0]} đến ${f.hop[1]}` : 'Khoảng số trên trục số');
}

// Băng giấy chia phần bằng nhau: rows = [[số phần, số phần tô], ...]
function strip(f) {
  const W = 400; const h = 38; const gap = 14; const H = f.rows.length * (h + gap);
  const b = f.rows.map(([n, k], r) => Array.from({ length: n }, (_, i) => `<rect x="${60 + (i * 330) / n}" y="${r * (h + gap) + 4}" width="${330 / n}" height="${h}" style="fill:${i < k ? '#cfc4ea' : 'var(--paper)'};stroke:${SERIES_COLORS[0]};stroke-width:1.4"/>`).join('') + `<text x="44" y="${r * (h + gap) + 29}" text-anchor="end" style="font-size:16px;font-weight:600">${k}/${n}</text>`).join('');
  return svg(W, H, b, f.rows.map(([n, k]) => `${k} phần trên ${n}`).join(', bằng '));
}

function bars(f) {
  const W = 440; const H = 260; const L = 52; const T = 14; const B = 34;
  const [y0, y1] = f.y;
  const Y = (v) => H - B - ((v - y0) / (y1 - y0)) * (H - T - B);
  const w = (W - L - 12) / f.labels.length;
  let b = '';
  for (let v = y0; v <= y1; v += f.dy) b += `<line class="fig-grid" x1="${L}" y1="${Y(v)}" x2="${W - 12}" y2="${Y(v)}"/><text x="${L - 7}" y="${Y(v) + 4}" text-anchor="end">${vn(v)}</text>`;
  f.labels.forEach((t, i) => { b += `<rect x="${L + i * w + w * 0.2}" y="${Y(f.values[i])}" width="${w * 0.6}" height="${Y(y0) - Y(f.values[i])}" style="fill:${SERIES_COLORS[0]}"/><text x="${L + (i + 0.5) * w}" y="${H - 12}" text-anchor="middle">${esc(t)}</text>`; });
  b += `<line class="fig-axis" x1="${L}" y1="${Y(y0)}" x2="${W - 12}" y2="${Y(y0)}"/><text transform="translate(13 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle" class="fig-lab">${esc(f.yl)}</text>`;
  return svg(W, H, b, `Biểu đồ cột ${f.yl}`);
}

// Tam giác vuông có ghi độ dài
function tri(f) {
  const b = `<path d="M50 160H250V30Z" style="fill:#efebf8;stroke:${SERIES_COLORS[0]};stroke-width:2.2;stroke-linejoin:round"/><path class="fig-axis" style="fill:none" d="M234 160v-16h16"/><text x="150" y="182" text-anchor="middle" style="font-size:16px">${esc(f.base)}</text><text x="262" y="100" style="font-size:16px">${esc(f.height)}</text><text x="138" y="84" text-anchor="end" style="font-size:16px">${esc(f.hyp)}</text>`;
  return svg(300, 194, b, `Tam giác vuông cạnh ${f.base}, ${f.height}, cạnh huyền ${f.hyp}`);
}

const EXTRA = { axis, strip, bars, tri };

export function renderFigure(f) {
  if (!f) return '';
  const body = f.kind === 'curve' ? curve(f) : f.kind === 'bbt' ? variation(f) : f.kind === 'lines' ? lines(f) : EXTRA[f.kind]?.(f) || '';
  return body ? `<figure class="q-figure">${body}${f.caption ? `<figcaption>${esc(f.caption)}</figcaption>` : ''}</figure>` : '';
}
