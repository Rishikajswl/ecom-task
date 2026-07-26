import { useState } from "react";
import {
  catalog,
  minQuantity,
  saveState,
  useBundle,
  useBundleDispatch,
  useDerived,
  type ReviewLine,
} from "../state/bundle";
import { formatMoney, formatMonthly } from "../lib/money";
import type { ReviewCategory } from "../types";
import { GuaranteeSeal, PlanIcon, TruckIcon } from "./Icons";
import { QuantityStepper } from "./QuantityStepper";

const CATEGORY_LABELS: Array<{ id: ReviewCategory; label: string }> = [
  { id: "cameras", label: "Cameras" },
  { id: "sensors", label: "Sensors" },
  { id: "accessories", label: "Accessories" },
];

function ReviewLineRow({ line }: { line: ReviewLine }) {
  const dispatch = useBundleDispatch();
  const { product, variantId, variantLabel, quantity } = line;
  const name =
    variantLabel && (product.variants?.length ?? 0) > 1
      ? `${product.name} — ${variantLabel}`
      : product.name;

  return (
    <li className="review-line">
      <span className="review-line__thumb">
        <img src={product.image} alt="" loading="lazy" />
      </span>
      <span className="review-line__name">{name}</span>
      <QuantityStepper
        size="sm"
        value={quantity}
        min={minQuantity(product)}
        onChange={(next) =>
          dispatch({
            type: "setQuantity",
            productId: product.id,
            variantId,
            quantity: next,
          })
        }
        label={name}
      />
      <span className="review-line__pricing">
        {line.compareTotal != null && line.compareTotal !== line.total && (
          <s className="price-compare">{formatMoney(line.compareTotal)}</s>
        )}
        <span className={line.total === 0 ? "price price--free" : "price"}>
          {line.total === 0 ? "FREE" : formatMoney(line.total)}
        </span>
      </span>
    </li>
  );
}

export function ReviewPanel() {
  const state = useBundle();
  const { lines, plan, totals } = useDerived();
  const [notice, setNotice] = useState<string | null>(null);

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(null), 2600);
  }

  return (
    <aside className="review" aria-label="Your security system">
      <p className="step__eyebrow">REVIEW</p>
      <div className="review__inner">
        <h2 className="review__title">Your security system</h2>
        <p className="review__subtitle">
          Review your personalized protection system designed to keep what matters
          most safe.
        </p>

        {CATEGORY_LABELS.map(({ id, label }) => {
          const group = lines.filter((line) => line.product.category === id);
          if (group.length === 0) return null;
          return (
            <section key={id} className="review-group">
              <h3 className="review-group__label">{label}</h3>
              <ul className="review-group__list">
                {group.map((line) => (
                  <ReviewLineRow key={line.key} line={line} />
                ))}
              </ul>
            </section>
          );
        })}

        {plan && (
          <section className="review-group">
            <h3 className="review-group__label">Plan</h3>
            <div className="review-line review-line--flat">
              <span className="review-line__thumb review-line__thumb--icon">
                <PlanIcon size={18} />
              </span>
              <span className="review-line__name review-line__name--brand">
                {plan.name}
              </span>
              <span className="review-line__pricing">
                {plan.compareAtPerMonth != null && (
                  <s className="price-compare">
                    {formatMonthly(plan.compareAtPerMonth)}
                  </s>
                )}
                <span className={plan.pricePerMonth === 0 ? "price price--free" : "price price--sale"}>
                  {plan.pricePerMonth === 0 ? "FREE" : formatMonthly(plan.pricePerMonth)}
                </span>
              </span>
            </div>
          </section>
        )}

        <div className="review-line review-line--flat review-shipping">
          <span className="review-line__thumb review-line__thumb--icon">
            <TruckIcon size={18} />
          </span>
          <span className="review-line__name">{catalog.shipping.name}</span>
          <span className="review-line__pricing">
            <s className="price-compare">{formatMoney(catalog.shipping.compareAt)}</s>
            <span className="price price--free">FREE</span>
          </span>
        </div>

        <div className="review-summary">
          <GuaranteeSeal size={72} className="review-summary__seal" />
          <div className="review-summary__totals">
            <span className="financing-pill">
              as low as {formatMonthly(totals.perMonth)}
            </span>
            <div className="review-summary__amounts">
              <s className="price-compare price-compare--lg">
                {formatMoney(totals.compareTotal)}
              </s>
              <span className="review-summary__total">{formatMoney(totals.total)}</span>
            </div>
          </div>
        </div>

        {totals.savings > 0 && (
          <p className="review-savings">
            Congrats! You're saving {formatMoney(totals.savings)} on your security
            bundle!
          </p>
        )}

        <button
          type="button"
          className="btn btn--primary review-checkout"
          onClick={() => flash("This is a prototype — checkout isn't wired up yet.")}
        >
          Checkout
        </button>
        <button
          type="button"
          className="save-link"
          onClick={() =>
            flash(
              saveState(state)
                ? "System saved! It will be right here when you come back."
                : "Couldn't save — storage is unavailable.",
            )
          }
        >
          Save my system for later
        </button>

        {notice && (
          <p className="review-notice" role="status">
            {notice}
          </p>
        )}
      </div>
    </aside>
  );
}
