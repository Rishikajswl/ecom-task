import {
  DEFAULT_VARIANT,
  minQuantity,
  productQuantity,
  useBundle,
  useBundleDispatch,
} from "../state/bundle";
import { formatMoney } from "../lib/money";
import type { Product } from "../types";
import { QuantityStepper } from "./QuantityStepper";
import { VariantSelector } from "./VariantSelector";

export function ProductCard({ product }: { product: Product }) {
  const state = useBundle();
  const dispatch = useBundleDispatch();

  const activeVariant = state.activeVariant[product.id] ?? DEFAULT_VARIANT;
  const activeQty = state.quantities[product.id]?.[activeVariant] ?? 0;
  const selected = productQuantity(state, product.id) > 0;

  return (
    <article className={`card${selected ? " card--selected" : ""}`}>
      {product.badge && <span className="card__badge">{product.badge}</span>}
      <div className="card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <h3 className="card__title">{product.name}</h3>
      <p className="card__desc">
        {product.description}{" "}
        <a
          className="learn-more"
          href="#"
          onClick={(e) => e.preventDefault()}
          aria-label={`Learn more about ${product.name}`}
        >
          Learn More
        </a>
      </p>
      <div className="card__spacer" />
      {product.variants && (
        <VariantSelector
          productName={product.name}
          variants={product.variants}
          activeId={activeVariant}
          onSelect={(variantId) =>
            dispatch({ type: "selectVariant", productId: product.id, variantId })
          }
        />
      )}
      <div className="card__footer">
        <QuantityStepper
          value={activeQty}
          min={product.required ? minQuantity(product) : 0}
          onChange={(quantity) =>
            dispatch({
              type: "setQuantity",
              productId: product.id,
              variantId: activeVariant,
              quantity,
            })
          }
          label={product.name}
        />
        <div className="card__pricing">
          {product.compareAt != null && (
            <s className="price-compare">{formatMoney(product.compareAt)}</s>
          )}
          <span className={`price${product.compareAt != null ? " price--sale" : ""}`}>
            {product.price === 0 ? "FREE" : formatMoney(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
