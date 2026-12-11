import { Hourglass } from "lucide-react";
import { StepCard } from "./StepCard";

const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export function PhaseSection({
	phase,
	phaseNumber,
	visibleSteps,
	stepNumberById,
	questlinesById,
	completedStepIds,
	nextStepId,
	onStepCompletedChange,
}) {
	if (visibleSteps.length === 0) {
		return null;
	}

	const titleId = `phase-title-${phase.id}`;
	const completedCount = visibleSteps.filter((step) => completedStepIds.has(step.id)).length;
	const isPhaseComplete = completedCount === visibleSteps.length;

	return (
		<section className="phase" aria-labelledby={titleId} data-complete={isPhaseComplete}>
			<header className="phase__header">
				<span className="phase__numeral" aria-hidden="true">
					{ROMAN_NUMERALS[phaseNumber - 1] ?? phaseNumber}
				</span>
				<div className="phase__heading">
					<h2 id={titleId} className="phase__title">
						{phase.title}
					</h2>
					<p className="phase__region">{phase.region}</p>
				</div>
				<span className="phase__count">
					{completedCount} / {visibleSteps.length}
				</span>
			</header>

			{phase.note && (
				<p className="phase__note">
					<Hourglass size={16} aria-hidden="true" />
					<span>{phase.note}</span>
				</p>
			)}

			<ol className="phase__steps">
				{visibleSteps.map((step) => (
					<StepCard
						key={step.id}
						step={step}
						stepNumber={stepNumberById.get(step.id)}
						questlinesById={questlinesById}
						isCompleted={completedStepIds.has(step.id)}
						isNext={step.id === nextStepId}
						onCompletedChange={onStepCompletedChange}
					/>
				))}
			</ol>
		</section>
	);
}
