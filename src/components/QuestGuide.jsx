import { useMemo, useState } from "react";
import { useStoredSet } from "@/hooks/useStoredSet";
import { ProgressHeader } from "./ProgressHeader";
import { ObjectiveBoard } from "./ObjectiveBoard";
import { PhaseSection } from "./PhaseSection";
import { GuideFooter } from "./GuideFooter";

const ALL_QUESTLINES = null;

function countCompletedSteps(steps, completedStepIds) {
	return steps.filter((step) => completedStepIds.has(step.id)).length;
}

function scrollToStep(stepId) {
	const stepElement = document.getElementById(`step-${stepId}`);

	if (!stepElement) {
		return;
	}

	const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	stepElement.scrollIntoView({
		behavior: prefersReducedMotion ? "auto" : "smooth",
		block: "center",
	});
	stepElement.querySelector('[role="checkbox"]')?.focus({ preventScroll: true });
}

export function QuestGuide({ guide }) {
	const {
		values: completedStepIds,
		setIncluded: setStepCompleted,
		clear: resetProgress,
	} = useStoredSet(guide.storageKey);
	const [activeQuestlineId, setActiveQuestlineId] = useState(ALL_QUESTLINES);

	const allSteps = useMemo(() => guide.phases.flatMap((phase) => phase.steps), [guide]);

	const stepNumberById = useMemo(
		() => new Map(allSteps.map((step, index) => [step.id, index + 1])),
		[allSteps],
	);

	const questlinesById = useMemo(
		() => new Map(guide.questlines.map((questline) => [questline.id, questline])),
		[guide],
	);

	const isFiltering = activeQuestlineId !== ALL_QUESTLINES;

	function isStepVisible(step) {
		return !isFiltering || step.questlineIds.includes(activeQuestlineId);
	}

	const nextStep = allSteps.find(
		(step) => isStepVisible(step) && !completedStepIds.has(step.id),
	);
	const completedStepCount = countCompletedSteps(allSteps, completedStepIds);
	const isGuideComplete = completedStepCount === allSteps.length;

	const questlineProgress = guide.questlines.map((questline) => {
		const questlineSteps = allSteps.filter((step) => step.questlineIds.includes(questline.id));

		return {
			...questline,
			completedCount: countCompletedSteps(questlineSteps, completedStepIds),
			totalCount: questlineSteps.length,
		};
	});

	function toggleQuestlineFocus(questlineId) {
		setActiveQuestlineId((currentId) =>
			currentId === questlineId ? ALL_QUESTLINES : questlineId,
		);
	}

	return (
		<>
			<ProgressHeader
				completedCount={completedStepCount}
				totalCount={allSteps.length}
				nextStep={nextStep}
				nextStepNumber={nextStep ? stepNumberById.get(nextStep.id) : null}
				finishedLabel={isGuideComplete ? "Route complete" : "Questline fulfilled"}
				onJumpToNextStep={() => scrollToStep(nextStep.id)}
			/>

			<ObjectiveBoard
				questlineProgress={questlineProgress}
				activeQuestlineId={activeQuestlineId}
				isFiltering={isFiltering}
				onToggleQuestline={toggleQuestlineFocus}
				onShowAll={() => setActiveQuestlineId(ALL_QUESTLINES)}
			/>

			{guide.phases.map((phase, phaseIndex) => (
				<PhaseSection
					key={phase.id}
					phase={phase}
					phaseNumber={phaseIndex + 1}
					visibleSteps={phase.steps.filter(isStepVisible)}
					stepNumberById={stepNumberById}
					questlinesById={questlinesById}
					completedStepIds={completedStepIds}
					nextStepId={nextStep?.id}
					onStepCompletedChange={setStepCompleted}
				/>
			))}

			{isGuideComplete && (
				<section className="completion-banner" aria-live="polite">
					<img
						src={guide.completion.emblem.image}
						alt=""
						width="112"
						height="112"
						className="completion-banner__emblem"
					/>
					<h2 className="completion-banner__title">{guide.completion.title}</h2>
					<p className="completion-banner__text">{guide.completion.text}</p>
				</section>
			)}

			<GuideFooter
				sources={guide.sources}
				hasProgress={completedStepCount > 0}
				onResetProgress={resetProgress}
			/>
		</>
	);
}
