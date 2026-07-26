import { useBundle, useBundleDispatch } from "../state/bundle";
import { formatMonthly } from "../lib/money";
import type { Plan } from "../types";

export function PlanCard({ plan }: { plan: Plan }) {
  const state = useBundle();
  const dispatch = useBundleDispatch();
  const selected = state.planId === plan.id;

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`card plan-card${selected ? " card--selected" : ""}`}
      onClick={() => dispatch({ type: "selectPlan", planId: plan.id })}
    >
      {plan.badge && <span className="card__badge">{plan.badge}</span>}
      <span className="plan-card__radio" aria-hidden>
        <span className="plan-card__radio-dot" />
      </span>
      <span className="plan-card__body">
        <span className="card__title">{plan.name}</span>
        <span className="card__desc">{plan.description}</span>
      </span>
      <span className="card__pricing plan-card__pricing">
        {plan.compareAtPerMonth != null && (
          <s className="price-compare">{formatMonthly(plan.compareAtPerMonth)}</s>
        )}
        <span className={`price${plan.compareAtPerMonth != null ? " price--sale" : ""}`}>
          {plan.pricePerMonth === 0 ? "FREE" : formatMonthly(plan.pricePerMonth)}
        </span>
      </span>
    </button>
  );
}
