import { GuideHero } from "./GuideHero";

export function GuideLayout({ guide, children }) {
	return (
		<div className="guide-page" data-game-theme={guide.themeId}>
			<div className="site-mark">Elden Handler</div>
			<GuideHero branding={guide.branding} />
			<main className="guide-content">{children}</main>
		</div>
	);
}
