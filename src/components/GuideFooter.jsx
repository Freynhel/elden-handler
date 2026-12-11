import { RotateCcw } from "lucide-react";

export function GuideFooter({ sources, hasProgress, onResetProgress }) {
	function confirmReset() {
		if (window.confirm("Reset all progress for this guide?")) {
			onResetProgress();
		}
	}

	return (
		<footer className="guide-footer">
			<p className="guide-footer__sources">
				Researched with{" "}
				{sources.map((source, index) => (
					<span key={source.url}>
						{index > 0 && " and "}
						<a href={source.url} target="_blank" rel="noreferrer">
							{source.name}
						</a>
					</span>
				))}
				.
			</p>

			<button
				type="button"
				className="text-button guide-footer__reset"
				onClick={confirmReset}
				disabled={!hasProgress}
			>
				<RotateCcw size={14} aria-hidden="true" />
				Reset progress
			</button>

			<p className="guide-footer__disclaimer">
				Fan-made guide. Elden Ring and all of its artwork belong to FromSoftware and Bandai
				Namco. Character and item images courtesy of the Elden Ring Wiki (wiki.gg).
			</p>
		</footer>
	);
}
