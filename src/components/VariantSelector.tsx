import type { Variant } from "../types";

interface VariantSelectorProps {
  productName: string;
  variants: Variant[];
  activeId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({
  productName,
  variants,
  activeId,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="variants" role="radiogroup" aria-label={`${productName} color`}>
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          role="radio"
          aria-checked={variant.id === activeId}
          className={`variant-chip${variant.id === activeId ? " variant-chip--active" : ""}`}
          onClick={() => onSelect(variant.id)}
        >
          <span className="variant-chip__swatch" style={{ background: variant.swatch }} />
          {variant.label}
        </button>
      ))}
    </div>
  );
}
