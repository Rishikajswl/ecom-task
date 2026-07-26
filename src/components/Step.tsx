import {
  catalog,
  selectedCountForStep,
  useBundle,
  useBundleDispatch,
} from "../state/bundle";
import type { StepDef } from "../types";
import { ChevronIcon, StepIcon } from "./Icons";
import { PlanCard } from "./PlanCard";
import { ProductCard } from "./ProductCard";

interface StepProps {
  step: StepDef;
  index: number;
  onNext: () => void;
}

export function Step({ step, index, onNext }: StepProps) {
  const state = useBundle();
  const dispatch = useBundleDispatch();
  const open = state.openStepId === step.id;
  const count = selectedCountForStep(state, step);
  const products = catalog.products.filter((p) => p.stepId === step.id);
  const contentId = `step-panel-${step.id}`;

  return (
    <section className={`step${open ? " step--open" : ""}`}>
      <p className="step__eyebrow">
        STEP {index + 1} OF {catalog.steps.length}
      </p>
      <button
        type="button"
        className="step__header"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => dispatch({ type: "toggleStep", stepId: step.id })}
      >
        <span className="step__icon">
          <StepIcon name={step.icon} />
        </span>
        <span className="step__title">{step.title}</span>
        <span className="step__meta">
          {open && (
            <span className="step__count">
              {count} selected
            </span>
          )}
          <ChevronIcon up={open} />
        </span>
      </button>
      {open && (
        <div className="step__content" id={contentId}>
          {step.kind === "plans" ? (
            <div className="plan-list" role="radiogroup" aria-label="Plans">
              {catalog.plans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} />
              ))}
            </div>
          ) : (
            <div className="card-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <div className="step__next">
            <button type="button" className="btn btn--outline" onClick={onNext}>
              {step.nextLabel}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
