// Fixed values instead of Math.random keep the embers identical between
// renders, so React never reshuffles the animation mid-flight.
const RISING_EMBERS = [
	{ left: "6%", size: 3, duration: 15, delay: 0, drift: "18px" },
	{ left: "14%", size: 2, duration: 19, delay: 6, drift: "-12px" },
	{ left: "22%", size: 4, duration: 13, delay: 3, drift: "24px" },
	{ left: "31%", size: 2, duration: 17, delay: 9, drift: "-20px" },
	{ left: "38%", size: 3, duration: 21, delay: 1, drift: "10px" },
	{ left: "46%", size: 2, duration: 14, delay: 11, drift: "-8px" },
	{ left: "53%", size: 4, duration: 18, delay: 4, drift: "16px" },
	{ left: "61%", size: 2, duration: 16, delay: 8, drift: "-22px" },
	{ left: "68%", size: 3, duration: 20, delay: 2, drift: "14px" },
	{ left: "76%", size: 2, duration: 13, delay: 10, drift: "-10px" },
	{ left: "84%", size: 4, duration: 17, delay: 5, drift: "20px" },
	{ left: "92%", size: 2, duration: 22, delay: 7, drift: "-16px" },
];

export function GuideHero({ branding }) {
	const { eyebrow, title, subtitle, summary } = branding;

	return (
		<header className="guide-hero">
			<div className="guide-hero__halo" aria-hidden="true" />

			<svg className="guide-hero__rings" viewBox="0 0 400 400" aria-hidden="true">
				<g className="guide-hero__ring guide-hero__ring--outer">
					<circle cx="200" cy="200" r="194" strokeDasharray="2 10" />
					<circle cx="200" cy="200" r="176" />
				</g>
				<g className="guide-hero__ring guide-hero__ring--inner">
					<circle cx="200" cy="200" r="132" strokeDasharray="60 24 4 24" />
					<circle cx="200" cy="200" r="96" strokeDasharray="1 7" />
				</g>
			</svg>

			<div className="guide-hero__embers" aria-hidden="true">
				{RISING_EMBERS.map((ember) => (
					<span
						key={ember.left}
						style={{
							"--ember-left": ember.left,
							"--ember-size": `${ember.size}px`,
							"--ember-duration": `${ember.duration}s`,
							"--ember-delay": `${ember.delay}s`,
							"--ember-drift": ember.drift,
						}}
					/>
				))}
			</div>

			<div className="guide-hero__content">
				<p className="guide-hero__eyebrow">{eyebrow}</p>
				<h1 className="guide-hero__title">
					{title.main}
					<em>{title.accent}</em>
					{title.trail}
				</h1>
				<p className="guide-hero__subtitle">{subtitle}</p>
				<p className="guide-hero__summary">{summary}</p>
			</div>
		</header>
	);
}
