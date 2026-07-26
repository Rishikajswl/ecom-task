import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from "react";
import rawCatalog from "../data/catalog.json";
import type { Catalog, Plan, Product, StepDef } from "../types";

export const catalog = rawCatalog as Catalog;

export const DEFAULT_VARIANT = "default";
const STORAGE_KEY = "bundle-builder:v1";

/** productId -> variantId -> quantity */
export type Quantities = Record<string, Record<string, number>>;

export interface BundleState {
  quantities: Quantities;
  /** Which variant each product card's stepper is currently bound to. */
  activeVariant: Record<string, string>;
  planId: string | null;
  openStepId: string | null;
}

export type BundleAction =
  | { type: "setQuantity"; productId: string; variantId: string; quantity: number }
  | { type: "selectVariant"; productId: string; variantId: string }
  | { type: "selectPlan"; planId: string }
  | { type: "toggleStep"; stepId: string }
  | { type: "openStep"; stepId: string };

const productById = new Map(catalog.products.map((p) => [p.id, p]));

export function getProduct(id: string): Product {
  const product = productById.get(id);
  if (!product) throw new Error(`Unknown product: ${id}`);
  return product;
}

export function minQuantity(product: Product): number {
  return product.required ? 1 : 0;
}

function seedState(): BundleState {
  const quantities: Quantities = {};
  const activeVariant: Record<string, string> = {};
  for (const product of catalog.products) {
    quantities[product.id] = { ...(product.seed ?? {}) };
    activeVariant[product.id] = product.variants?.[0]?.id ?? DEFAULT_VARIANT;
  }
  return {
    quantities,
    activeVariant,
    planId: catalog.seedPlanId,
    openStepId: catalog.steps[0].id,
  };
}

function loadSavedState(): BundleState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Partial<BundleState>;
    if (!saved || typeof saved !== "object" || !saved.quantities) return null;
    const base = seedState();
    // Merge over the seed so new catalog products still get sane defaults,
    // and products removed from the catalog are dropped.
    for (const product of catalog.products) {
      const savedQty = saved.quantities[product.id];
      if (savedQty) base.quantities[product.id] = { ...savedQty };
      const savedVariant = saved.activeVariant?.[product.id];
      if (
        savedVariant &&
        (savedVariant === DEFAULT_VARIANT ||
          product.variants?.some((v) => v.id === savedVariant))
      ) {
        base.activeVariant[product.id] = savedVariant;
      }
    }
    if (saved.planId === null || catalog.plans.some((p) => p.id === saved.planId)) {
      base.planId = saved.planId ?? null;
    }
    return base;
  } catch {
    return null;
  }
}

export function initialState(): BundleState {
  return loadSavedState() ?? seedState();
}

export function saveState(state: BundleState): boolean {
  try {
    const { quantities, activeVariant, planId } = state;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ quantities, activeVariant, planId }),
    );
    return true;
  } catch {
    return false;
  }
}

function reducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case "setQuantity": {
      const product = getProduct(action.productId);
      const quantity = Math.max(minQuantity(product), Math.min(99, action.quantity));
      return {
        ...state,
        quantities: {
          ...state.quantities,
          [action.productId]: {
            ...state.quantities[action.productId],
            [action.variantId]: quantity,
          },
        },
      };
    }
    case "selectVariant":
      return {
        ...state,
        activeVariant: {
          ...state.activeVariant,
          [action.productId]: action.variantId,
        },
      };
    case "selectPlan":
      return { ...state, planId: action.planId };
    case "toggleStep":
      return {
        ...state,
        openStepId: state.openStepId === action.stepId ? null : action.stepId,
      };
    case "openStep":
      return { ...state, openStepId: action.stepId };
  }
}

/* ---------- derived data ---------- */

export interface ReviewLine {
  key: string;
  product: Product;
  variantId: string;
  variantLabel?: string;
  quantity: number;
  /** Line total in cents (price * qty). */
  total: number;
  /** Struck-through line total, when the product has a compare-at price. */
  compareTotal?: number;
}

export interface Totals {
  /** One-time charges due today, in cents. */
  total: number;
  /** Pre-discount total (compare-at prices + shipping), in cents. */
  compareTotal: number;
  savings: number;
  perMonth: number;
}

export function productQuantity(state: BundleState, productId: string): number {
  return Object.values(state.quantities[productId] ?? {}).reduce((a, b) => a + b, 0);
}

export function selectedCountForStep(state: BundleState, step: StepDef): number {
  if (step.kind === "plans") return state.planId ? 1 : 0;
  return catalog.products.filter(
    (p) => p.stepId === step.id && productQuantity(state, p.id) > 0,
  ).length;
}

export function reviewLines(state: BundleState): ReviewLine[] {
  const lines: ReviewLine[] = [];
  for (const product of catalog.products) {
    const byVariant = state.quantities[product.id] ?? {};
    const variantIds = product.variants?.map((v) => v.id) ?? [DEFAULT_VARIANT];
    for (const variantId of variantIds) {
      const quantity = byVariant[variantId] ?? 0;
      if (quantity <= 0) continue;
      lines.push({
        key: `${product.id}:${variantId}`,
        product,
        variantId,
        variantLabel: product.variants?.find((v) => v.id === variantId)?.label,
        quantity,
        total: product.price * quantity,
        compareTotal:
          product.compareAt != null ? product.compareAt * quantity : undefined,
      });
    }
  }
  return lines;
}

export function selectedPlan(state: BundleState): Plan | null {
  return catalog.plans.find((p) => p.id === state.planId) ?? null;
}

export function computeTotals(lines: ReviewLine[]): Totals {
  let total = 0;
  let compareTotal = 0;
  for (const line of lines) {
    total += line.total;
    compareTotal += line.compareTotal ?? line.total;
  }
  total += catalog.shipping.price;
  compareTotal += catalog.shipping.compareAt;
  return {
    total,
    compareTotal,
    savings: compareTotal - total,
    perMonth: Math.ceil(total / catalog.financingMonths),
  };
}

/* ---------- context ---------- */

const StateContext = createContext<BundleState | null>(null);
const DispatchContext = createContext<Dispatch<BundleAction> | null>(null);

export function BundleProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

export function useBundle(): BundleState {
  const state = useContext(StateContext);
  if (!state) throw new Error("useBundle must be used inside BundleProvider");
  return state;
}

export function useBundleDispatch(): Dispatch<BundleAction> {
  const dispatch = useContext(DispatchContext);
  if (!dispatch) throw new Error("useBundleDispatch must be used inside BundleProvider");
  return dispatch;
}

export function useDerived() {
  const state = useBundle();
  return useMemo(() => {
    const lines = reviewLines(state);
    const plan = selectedPlan(state);
    return { lines, plan, totals: computeTotals(lines) };
  }, [state]);
}
