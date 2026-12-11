import { memo } from "react";
import { MapPin, TriangleAlert } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

function StepCardComponent({ step, stepNumber, questlinesById, isCompleted, isNext, onCompletedChange }) {
	const checkboxId = `step-checkbox-${step.id}`;
	const hasExtraInformation = Boolean(step.detail || step.warning);

	return (
		<li
			id={`step-${step.id}`}
			className="step-card"
			data-completed={isCompleted}
			data-next={isNext}
		>
			<Checkbox
				id={checkboxId}
				className="step-card__checkbox"
				checked={isCompleted}
				onCheckedChange={(checkedState) => onCompletedChange(step.id, checkedState === true)}
			/>

			<div className="step-card__body">
				<div className="step-card__meta">
					<span className="step-card__number">{String(stepNumber).padStart(2, "0")}</span>
					{step.questlineIds.map((questlineId) => (
						<span key={questlineId} className="questline-tag" data-questline={questlineId}>
							{questlinesById.get(questlineId).name}
						</span>
					))}
					{isNext && <span className="step-card__next-badge">Next</span>}
				</div>

				<label htmlFor={checkboxId} className="step-card__title">
					{step.title}
				</label>

				<p className="step-card__location">
					<MapPin size={14} aria-hidden="true" />
					<span>{step.location}</span>
				</p>

				{hasExtraInformation && (
					<div className="step-card__extra">
						<div className="step-card__extra-inner">
							{step.detail && <p className="step-card__detail">{step.detail}</p>}
							{step.warning && (
								<p className="step-card__warning">
									<TriangleAlert size={15} aria-hidden="true" />
									<span>{step.warning}</span>
								</p>
							)}
						</div>
					</div>
				)}
			</div>

			{step.item && (
				<span className="step-card__item" title={step.item.name}>
					<img
						src={step.item.image}
						alt={step.item.name}
						width="112"
						height="112"
						loading="lazy"
						decoding="async"
					/>
				</span>
			)}
		</li>
	);
}

// The guide renders about fifty cards; memoizing keeps a single toggle from
// re-rendering every other card.
export const StepCard = memo(StepCardComponent);
