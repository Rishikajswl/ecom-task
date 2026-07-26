interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  label: string;
  size?: "md" | "sm";
}

export function QuantityStepper({
  value,
  min = 0,
  max = 99,
  onChange,
  label,
  size = "md",
}: QuantityStepperProps) {
  return (
    <div className={`stepper stepper--${size}`} role="group" aria-label={`Quantity for ${label}`}>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Decrease quantity of ${label}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className="stepper__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="stepper__btn"
        aria-label={`Increase quantity of ${label}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
