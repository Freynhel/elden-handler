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
					const QuestlineIcon = questline.icon;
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
							onClick={() => onToggleQuestline(questline.id)}
						>
							<span className="objective-card__sigil">
								<QuestlineIcon size={19} aria-hidden="true" />
							</span>
							<span className="objective-card__name">{questline.name}</span>
							<span className="objective-card__goal">{questline.objective}</span>
							<span className="objective-card__meter" aria-hidden="true">
								<span
									className="objective-card__meter-fill"
									style={{ "--progress": progressRatio }}
								/>
							</span>
							<span className="objective-card__status">
								{isFulfilled
									? "Fulfilled"
									: `${questline.completedCount} / ${questline.totalCount} steps`}
							</span>
						</button>
					);
				})}
			</div>
		</section>
	);
}
