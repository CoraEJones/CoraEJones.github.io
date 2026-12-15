class SiliconAbsorption extends HTMLElement {
	connectedCallback() {
		queueMicrotask(() => {
			if (!this.isConnected) return;

			const slider = this.querySelector("input");
			const distance = this.querySelector("[data-distance]");
			const rows = [...this.querySelectorAll("[data-absorption]")].map((row) => ({
				coefficient: Number(row.dataset.absorption),
				bar: row.querySelector("[data-bar]"),
				value: row.querySelector("[data-percent]"),
			}));

			const update = () => {
				const distanceInCm = slider.valueAsNumber * 1e-7;
				distance.value = slider.value + " nm";
				slider.setAttribute("aria-valuetext", distance.value);

				for (const { coefficient, bar, value } of rows) {
					const transmission = 100 * Math.exp(-coefficient * distanceInCm);
					bar.style.width = transmission + "%";
					value.textContent = transmission.toFixed(2) + "%";
				}
			};

			slider.oninput = update;
			update();
			slider.hidden = false;
		});
	}
}

if (!customElements.get("silicon-absorption")) {
	customElements.define("silicon-absorption", SiliconAbsorption);
}
