export interface Variant {
  id: string;
  label: string;
  swatch: string;
}

export type ReviewCategory = "cameras" | "sensors" | "accessories";

export interface Product {
  id: string;
  stepId: string;
  category: ReviewCategory;
  name: string;
  description: string;
  badge?: string;
  image: string;
  /** Unit price in cents. 0 means FREE. */
  price: number;
  /** Compare-at (struck-through) unit price in cents. */
  compareAt?: number;
  variants?: Variant[];
  /** Required products can't be removed (min quantity 1). */
  required?: boolean;
  /** Initial quantities keyed by variant id ("default" when no variants). */
  seed?: Record<string, number>;
}

export interface Plan {
  id: string;
  name: string;
  description: string;
  badge?: string;
  /** Monthly price in cents. 0 means free. */
  pricePerMonth: number;
  compareAtPerMonth?: number;
}

export interface StepDef {
  id: string;
  title: string;
  icon: string;
  nextLabel: string;
  kind: "products" | "plans";
}

export interface Catalog {
  steps: StepDef[];
  products: Product[];
  plans: Plan[];
  seedPlanId: string;
  shipping: { name: string; price: number; compareAt: number };
  financingMonths: number;
  guarantee: { badge: string; heading: string; body: string };
}
