function initializeReader(reader) {
	const controller = new AbortController();
	const $ = (id) => reader.querySelector("#" + id),
		val = (id) => Number($(id).value),
		put = (id, t) => ($(id).textContent = t),
		bind = (ids, fn) =>
			ids.forEach((id) =>
				$(id).addEventListener("input", fn, { signal: controller.signal }),
			),
		reset = (pairs, fn) => {
			Object.entries(pairs).forEach(([id, v]) => ($(id).value = v));
			fn();
		},
		path = (n, fn) =>
			Array.from(
				{ length: n + 1 },
				(_, i) =>
					`${i ? "L" : "M"}${fn(i / n)
						.map((x) => x.toFixed(2))
						.join(" ")}`,
			).join(" "),
		pi = Math.PI;
	function opd() {
		const a = val("na"),
			b = val("nb"),
			h = val("ha"),
			j = val("hb"),
			o1 = (a - 1.34) * h,
			o2 = (b - 1.34) * j;
		put("naV", a.toFixed(3));
		put("nbV", b.toFixed(3));
		put("haV", h.toFixed(1) + " μm");
		put("hbV", j.toFixed(1) + " μm");
		put("pa", ((2 * pi * o1) / 0.633).toFixed(3) + " rad");
		put("pb", ((2 * pi * o2) / 0.633).toFixed(3) + " rad");
		put("pd", (Math.abs(o1 - o2) * 1000).toFixed(1) + " nm");
		$("opdPlot").innerHTML = [
			[150, a, h, "A"],
			[450, b, j, "B"],
		]
			.map(
				([x, n, d, l]) =>
					`<rect x="${x - 115}" y="10" width="230" height="135" rx="6" fill="#e9f3f2"/><rect x="${x - 64}" y="${77 - d * 3.5}" width="128" height="${d * 7}" rx="4" fill="#397fa8" fill-opacity="${0.14 + (n - 1.34) * 8}" stroke="#397fa8"/>${[-40, 0, 40].map((v) => `<path d="M${x + v} 14 V140 l-5 -8 m5 8 l5 -8" stroke="#b58b47" fill="none" stroke-dasharray="5 3"/>`).join("")}<text x="${x}" y="161" text-anchor="middle">样品 ${l} · n=${n.toFixed(3)} · ${d.toFixed(1)} μm</text>`,
			)
			.join("");
	}
	bind(["na", "nb", "ha", "hb"], opd);
	$("opdReset").onclick = () =>
		reset({ na: 1.38, nb: 1.36, ha: 5, hb: 10 }, opd);
	opd();
	let running = false,
		raf = 0,
		last = 0;
	function grating() {
		const p = val("gt");
		put("gtV", p + "°");
		const panels = [
			{ x: 20, p: 0, name: "静态光栅 · 无频移" },
			{ x: 320, p, name: "移动光栅 · f₀ ± fₐ" },
		];
		$("grating").innerHTML = panels
			.map(
				({ x, p, name }, i) =>
					`<clipPath id="clip${i}"><rect x="${x + 20}" y="30" width="220" height="122"/></clipPath><rect x="${x + 20}" y="30" width="220" height="122" rx="5" fill="#e8f1f3" stroke="#95b8c7"/><g clip-path="url(#clip${i})">${Array.from({ length: 12 }, (_, k) => `<rect x="${x + 10 + (k - 1) * 25 + (p / 360) * 25}" y="30" width="10" height="122" fill="#71a2bd" opacity=".65"/>`).join("")}</g><path d="M${x} 110 L${x + 130} 95 L${x + 255} 53 M${x + 130} 95 L${x + 255} 95" stroke="#bc5547" stroke-width="2.5" fill="none"/><text x="${x + 130}" y="20" text-anchor="middle">${name}</text>${i ? `<path d="M${x + 74} 169 h95 l-9 -6 m9 6 l-9 6" fill="none" stroke="#176d70" stroke-width="2"/>` : ""}<path d="${path(200, (t) => [x + 20 + t * 220, 218 - 22 * Math.cos(t * 2 * pi * 6 - (p * pi) / 180)])}" fill="none" stroke="#176d70" stroke-width="2"/><path d="M${x + 20} 218 H${x + 240}" stroke="#a5b6b5" stroke-dasharray="3 3"/><text x="${x + 130}" y="253" text-anchor="middle">折射率 n(x,t)</text>`,
			)
			.join("");
	}
	function animate(t) {
		if (!running) return;
		if (last) {
			$("gt").value = (val("gt") + (t - last) * 0.1) % 360;
			grating();
		}
		last = t;
		raf = requestAnimationFrame(animate);
	}
	function stop() {
		running = false;
		cancelAnimationFrame(raf);
		$("play").textContent = "播放移动光栅";
		last = 0;
	}
	bind(["gt"], grating);
	$("play").onclick = () => {
		if (running) {
			stop();
			return;
		}
		running = true;
		last = 0;
		$("play").textContent = "暂停";
		raf = requestAnimationFrame(animate);
	};
	$("gReset").onclick = () => {
		stop();
		$("gt").value = 0;
		grating();
	};
	grating();
	function wavePlot(id, curve, samples, maxY, maxX, xLabel) {
		const left = 45,
			right = 570,
			top = 22,
			bottom = 174;
		$(id).innerHTML =
			`<path class="axis" d="M${left} ${top} V${bottom} H${right}" fill="none"/>${[0, 0.5, 1].map((v) => `<path d="M${left} ${bottom - v * (bottom - top)} H${right}" stroke="#dce4e2" stroke-dasharray="4 4"/><text x="${left - 7}" y="${bottom - v * (bottom - top) + 4}" text-anchor="end">${(maxY * v).toFixed(maxY <= 1 ? 1 : 0)}</text>`).join("")}<path class="curve" d="${path(500, (t) => [left + t * (right - left), bottom - (curve(t * maxX) / maxY) * (bottom - top)])}"/>${samples.map(([t, v, l]) => `<path d="M${left + (t / maxX) * (right - left)} ${bottom} V${bottom - (v / maxY) * (bottom - top)}" stroke="#c5ac83" stroke-dasharray="4 3"/><circle class="sample" cx="${left + (t / maxX) * (right - left)}" cy="${bottom - (v / maxY) * (bottom - top)}" r="5"/><text x="${left + (t / maxX) * (right - left)}" y="${Math.max(12, bottom - (v / maxY) * (bottom - top) - 10)}" text-anchor="middle">${l}</text>`).join("")}<text x="${left}" y="192">0</text><text x="${right}" y="192" text-anchor="end">${xLabel}</text><text x="8" y="14">I</text>`;
	}
	function beat() {
		const d = val("df"),
			f = val("fps"),
			period = d ? 1 / d : Infinity,
			step = 1 / f,
			end = Math.max(4 * step, d ? period : 0),
			curve = (t) => (1 + Math.cos(2 * pi * d * t)) / 2;
		put("dfV", d + " Hz");
		put("fpsV", f + " fps");
		put("beatT", d ? (1e6 / d).toFixed(0) + " μs" : "∞");
		put("beatP", ((360 * d) / f).toFixed(1) + "°");
		put("aom2", (110 + d / 1e6).toFixed(6) + " MHz");
		wavePlot(
			"beatPlot",
			curve,
			Array.from({ length: 4 }, (_, i) => [i * step, curve(i * step), "I" + i]),
			1,
			end,
			(end * 1e6).toFixed(0) + " μs",
		);
		put(
			"beatStatus",
			d === 0
				? "没有频差，因此没有由外差驱动的时间相移。"
				: 4 * d === f
					? "相邻帧相差 90°，满足论文采用的标准四步采样条件。"
					: d >= f / 2
						? "当前拍频达到或超过 Nyquist 频率，存在混叠风险，也不满足论文的 90° 采样条件。"
						: "当前相移不等于 90°；不能直接使用论文的标准四步公式。",
		);
	}
	bind(["df", "fps"], beat);
	$("beatReset").onclick = () => reset({ df: 1250, fps: 5000 }, beat);
	beat();
	function phase() {
		const p = val("phi"),
			a = val("avg"),
			b = val("amp"),
			r = (p * pi) / 180,
			curve = (t) => a + b * Math.cos(r + 2 * pi * t),
			v = [0, 0.25, 0.5, 0.75].map(curve);
		put("phiV", p + "°");
		put("avgV", a);
		put("ampV", b);
		wavePlot(
			"phasePlot",
			curve,
			v.map((q, i) => [i * 0.25, q, "I" + i]),
			240,
			1,
			"800 μs",
		);
		$("phaseVals").innerHTML = v
			.map(
				(q, i) =>
					`<div class="metric"><span>I${i}</span><b>${q.toFixed(2)}</b></div>`,
			)
			.join("");
		const x = v[0] - v[2],
			y = v[3] - v[1],
			rec = (Math.atan2(y, x) * 180) / pi;
		put(
			"recovered",
			`I₀−I₂ = ${x.toFixed(2)}；I₃−I₁ = ${y.toFixed(2)}；恢复相位 = ${rec.toFixed(2)}°`,
		);
	}
	bind(["phi", "avg", "amp"], phase);
	$("phaseReset").onclick = () => reset({ phi: 30, avg: 100, amp: 60 }, phase);
	phase();
	const N = 220,
		planes = Array.from({ length: 4 }, () => new Float32Array(N * N)),
		recovered = new Float32Array(N * N);
	for (let y = 0; y < N; y++)
		for (let x = 0; x < N; x++) {
			let u = (x - N / 2) / (N / 2),
				v = (y - N / 2) / (N / 2),
				r = u * u + v * v,
				p = Math.max(
					0,
					1.9 * Math.sqrt(Math.max(0, 1 - r / 0.68)) +
						0.8 * Math.exp(-((u + 0.22) ** 2 + (v + 0.1) ** 2) / 0.023) +
						0.75 * Math.exp(-((u - 0.18) ** 2 + (v - 0.18) ** 2) / 0.018) -
						0.48 * Math.exp(-r / 0.15),
				),
				carrier = (x / N) * 10 * pi,
				i = y * N + x;
			for (let k = 0; k < 4; k++)
				planes[k][i] = 0.5 + 0.45 * Math.cos(p + carrier + (k * pi) / 2);
			let z =
				Math.atan2(planes[3][i] - planes[1][i], planes[0][i] - planes[2][i]) -
				carrier;
			recovered[i] = Math.atan2(Math.sin(z), Math.cos(z));
		}
	function color(t) {
		const stops = [
				[35, 58, 118],
				[22, 155, 154],
				[229, 200, 77],
				[184, 73, 55],
			],
			s = Math.min(2.99999, Math.max(0, t) * 3),
			i = Math.floor(s),
			f = s - i;
		return stops[i].map((c, j) => Math.round(c + (stops[i + 1][j] - c) * f));
	}
	function drawCanvas(id, fn) {
		const ctx = $(id).getContext("2d"),
			img = ctx.createImageData(N, N);
		for (let i = 0; i < N * N; i++) {
			let c = fn(i);
			img.data.set([...c, 255], 4 * i);
		}
		ctx.putImageData(img, 0, 0);
	}
	function frame(k) {
		drawCanvas("fringe", (i) => Array(3).fill(Math.round(255 * planes[k][i])));
		put("frameName", "原始干涉图 I" + k + " · " + k * 90 + "°");
		reader.querySelectorAll("[data-frame]").forEach((b) => {
			b.setAttribute("aria-pressed", String(+b.dataset.frame === k));
		});
	}
	reader
		.querySelectorAll("[data-frame]")
		.forEach((b) => (b.onclick = () => frame(+b.dataset.frame)));
	drawCanvas("phaseImage", (i) =>
		color(Math.min(1, Math.max(0, recovered[i] / 2.5))),
	);
	frame(0);
	function radon() {
		const deg = val("theta"),
			a = (deg * pi) / 180,
			objs = [
				[-25, -19, 11, 1],
				[27, 23, 17, 0.65],
			],
			project = (s) =>
				objs.reduce(
					(sum, [x, y, sig, amp]) =>
						sum +
						amp *
							sig *
							Math.sqrt(2 * pi) *
							Math.exp(
								-((s - x * Math.cos(a) - y * Math.sin(a)) ** 2) /
									(2 * sig * sig),
							),
					0,
				),
			max = 55;
		put("thetaV", deg + "°");
		$("radonPlot").innerHTML =
			`<circle cx="130" cy="117" r="87" fill="#e4efed" stroke="#a5b6b5"/>${objs.map(([x, y, sig, amp]) => `<circle cx="${130 + x}" cy="${117 + y}" r="${sig * 1.5}" fill="#397fa8" opacity="${amp * 0.72}"/>`).join("")}<g transform="rotate(${deg} 130 117)">${[-70, -50, -30, -10, 10, 30, 50, 70].map((x) => `<path d="M${130 + x} 14 V220" stroke="#ba8a4f" opacity=".5"/>`).join("")}<path d="M30 220 H230" stroke="#176d70" stroke-width="2"/></g><text x="130" y="241" text-anchor="middle">二维折射率差分布</text><path d="M255 117 h30 l-8 -5 m8 5 l-8 5" stroke="#637477" fill="none"/><path class="axis" d="M310 24 V210 H580" fill="none"/><path class="curve" d="${path(250, (t) => [310 + 270 * t, 210 - (170 * project(-90 + 180 * t)) / max])}"/><text x="445" y="241" text-anchor="middle">Pθ(s) · 投影积分（相对单位）</text>`;
	}
	bind(["theta"], radon);
	radon();
	function speed() {
		let n = val("angles"),
			t = val("sw"),
			a = n * 0.8,
			s = (n - 1) * t,
			total = a + s;
		put("anglesV", n + " 个");
		put("swV", t + " ms");
		put("nframe", n * 4 + " 张");
		put("acq", a.toFixed(1) + " ms");
		put("switch", (s / 1000).toFixed(3) + " s");
		put("total", (total / 1000).toFixed(3) + " s");
		$("acqBar").style.width = (100 * a) / total + "%";
		$("swBar").style.width = (100 * s) / total + "%";
	}
	bind(["angles", "sw"], speed);
	$("speedReset").onclick = () => reset({ angles: 120, sw: 5 }, speed);
	speed();

	return () => {
		controller.abort();
		stop();
	};
}

class TpmReader extends HTMLElement {
	#cleanup;

	connectedCallback() {
		this.#cleanup ??= initializeReader(this);
	}

	disconnectedCallback() {
		this.#cleanup?.();
		this.#cleanup = undefined;
	}
}

if (!customElements.get("tpm-reader")) {
	customElements.define("tpm-reader", TpmReader);
}
