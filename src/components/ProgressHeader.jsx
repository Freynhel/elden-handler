import { ArrowDown, Check } from "lucide-react";

export function ProgressHeader({
	completedCount,
	totalCount,
	nextStep,
	nextStepNumber,
	finishedLabel,
	onJumpToNextStep,
}) {
	const progressRatio = totalCount === 0 ? 0 : completedCount / totalCount;

	return (
		<div className="progress-header">
			<div className="progress-header__row">
				<div className="progress-header__summary">
					<span className="progress-header__label">Route</span>
					<span className="progress-header__count">
						{completedCount} / {totalCount}
					</span>
				</div>

				{nextStep ? (
					<button
						type="button"
						className="progress-header__next"
						onClick={onJumpToNextStep}
					>
						<span className="progress-header__next-label">
							Next {String(nextStepNumber).padStart(2, "0")}
						</span>
						<span className="progress-header__next-title">{nextStep.title}</span>
						<ArrowDown size={15} aria-hidden="true" />
					</button>
				) : (
					<span className="progress-header__finished">
						<Check size={15} aria-hidden="true" />
						{finishedLabel}
					</span>
				)}
			</div>

			<div
				className="progress-header__track"
				role="progressbar"
				aria-label="Route progress"
				aria-valuemin={0}
				aria-valuemax={totalCount}
				aria-valuenow={completedCount}
			>
				<div className="progress-header__fill" style={{ "--progress": progressRatio }} />
			</div>
		</div>
	);
}
