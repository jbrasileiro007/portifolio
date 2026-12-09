const $ = s => document.querySelector(s);

/* Alternar tema claro/escuro */
$('#th').onclick = () => {
    const r = document.documentElement;
    r.dataset.theme = getComputedStyle(r).colorScheme === 'dark' ? 'light' : 'dark';
};

/* SVG generativo: toroide em malha, girando devagar */
(() => {
    const A = $('#mA'), B = $('#mB'), dot = $('#dot');
    if (!A) return;

    const N = 34, P = 110, S = 96, TAU = Math.PI * 2;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function pt(u, v, t, cx, sx, cy, sy) {
        const r = .42 * (1 + .28 * Math.sin(3 * u + t * .8));
        const q = 1 + r * Math.cos(v);
        const x = q * Math.cos(u), y = q * Math.sin(u), z = r * Math.sin(v);
        const y1 = y * cx - z * sx, z1 = y * sx + z * cx;
        const x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
        const k = 3.4 / (3.4 - z2);
        return (200 + x2 * S * k).toFixed(1) + ' ' + (150 + y1 * S * k).toFixed(1);
    }

    function frame(t) {
        const ax = 1 + .3 * Math.sin(t * .3), ay = t * .25;
        const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
        let a = '', b = '';
        for (let i = 0; i < N; i++) {
            const v0 = i * TAU / N;
            let da = '', db = '';
            for (let j = 0; j <= P; j++) {
                const u = j * TAU / P;
                da += (j ? 'L' : 'M') + pt(u, v0 + 2 * u, t, cx, sx, cy, sy);
                db += (j ? 'L' : 'M') + pt(u, v0 - 2 * u, t, cx, sx, cy, sy);
            }
            a += da; b += db;
        }
        A.setAttribute('d', a);
        B.setAttribute('d', b);

        const o = t * .6, c = Math.cos(-.21), s = Math.sin(-.21);
        dot.setAttribute('cx', (200 + 178 * Math.cos(o) * c - 104 * Math.sin(o) * s).toFixed(1));
        dot.setAttribute('cy', (150 + 178 * Math.cos(o) * s + 104 * Math.sin(o) * c).toFixed(1));
    }

    if (still) { frame(0); return; }

    let last = 0;
    (function loop(ms) {
        if (ms - last > 33) { last = ms; frame(ms / 1000); }
        requestAnimationFrame(loop);
    })(0);
})();
