const lightSpeed = 299792458;

function delayInFemtoseconds(diameterInMeters, na) {
	return (diameterInMeters * na * 1e15) /
		(2 * lightSpeed * (1 + Math.sqrt(1 - na ** 2)));
}

function plotY(delay) {
	return (211 - (Math.log10(delay) + 1) * 37).toFixed(2);
}

class MetalensDelayPlot extends HTMLElement {
	connectedCallback() {
		queueMicrotask(() => {
			if (!this.isConnected) return;

			const input = this.querySelector("input");
			const control = this.querySelector("[data-control]");
			const naValue = this.querySelector("[data-na]");
			const curve = this.querySelector("[data-curve]");
			const mmPoint = this.querySelector("[data-mm-point]");
			const cmPoint = this.querySelector("[data-cm-point]");
			const mmValue = this.querySelector("[data-mm]");
			const cmValue = this.querySelector("[data-cm]");

			const update = () => {
				const na = input.valueAsNumber;
				const atTenMicrons = delayInFemtoseconds(1e-5, na);
				const atOneMm = delayInFemtoseconds(1e-3, na);
				const atOneCm = delayInFemtoseconds(1e-2, na);

				naValue.value = na.toFixed(2);
				input.setAttribute("aria-valuetext", naValue.value);
				curve.setAttribute("d", `M67 ${plotY(atTenMicrons)}L478 ${plotY(atOneCm)}`);
				mmPoint.setAttribute("cy", plotY(atOneMm));
				cmPoint.setAttribute("cy", plotY(atOneCm));
				mmValue.textContent = `${atOneMm.toFixed(1)} fs`;
				cmValue.textContent = `${(atOneCm / 1000).toFixed(3)} ps`;
			};

			input.oninput = update;
			update();
			control.hidden = false;
		});
	}
}

if (!customElements.get("metalens-delay-plot")) {
	customElements.define("metalens-delay-plot", MetalensDelayPlot);
}
