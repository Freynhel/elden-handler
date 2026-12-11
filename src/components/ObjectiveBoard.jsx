export function ObjectiveBoard({
	questlineProgress,
	activeQuestlineId,
	isFiltering,
	onToggleQuestline,
	onShowAll,
}) {
	return (
		<section className="objective-board" aria-labelledby="objective-board-title">
			<div className="objective-board__heading">
				<h2 id="objective-board-title" className="objective-board__title">
					Five Fates
				</h2>
				{isFiltering ? (
					<button type="button" className="text-button" onClick={onShowAll}>
						Show every questline
					</button>
				) : (
					<p className="objective-board__hint">Select a fate to focus the route on it.</p>
				)}
			</div>

			<div className="objective-board__grid">
				{questlineProgress.map((questline) => {
					const isFulfilled = questline.completedCount === questline.totalCount;
					const progressRatio = questline.completedCount / questline.totalCount;

					return (
						<button
							key={questline.id}
							type="button"
							className="objective-card"
							data-questline={questline.id}
							data-fulfilled={isFulfilled}
							aria-pressed={activeQuestlineId === questline.id}
							style={{ "--progress": progressRatio }}
							onClick={() => onToggleQuestline(questline.id)}
						>
							<span className="objective-card__portrait">
								<img src={questline.portrait} alt="" width="480" height="480" decoding="async" />
							</span>

							<span className="objective-card__body">
								<span className="objective-card__heading">
									<span className="objective-card__sigil" title={questline.emblem.name}>
										<img src={questline.emblem.image} alt="" width="112" height="112" />
									</span>
									<span className="objective-card__name">{questline.name}</span>
								</span>
								<span className="objective-card__goal">{questline.objective}</span>
								<span className="objective-card__meter" aria-hidden="true">
									<span className="objective-card__meter-fill" />
								</span>
								<span className="objective-card__status">
									{isFulfilled
										? "Fulfilled"
										: `${questline.completedCount} / ${questline.totalCount} steps`}
								</span>
							</span>
						</button>
					);
				})}
			</div>
		</section>
	);
}
