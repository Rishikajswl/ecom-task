import { catalog, useBundleDispatch } from "../state/bundle";
import { Step } from "./Step";

export function Builder({ onReview }: { onReview: () => void }) {
  const dispatch = useBundleDispatch();

  return (
    <div className="builder">
      {catalog.steps.map((step, index) => (
        <Step
          key={step.id}
          step={step}
          index={index}
          onNext={() => {
            const next = catalog.steps[index + 1];
            if (next) {
              dispatch({ type: "openStep", stepId: next.id });
            } else {
              onReview();
            }
          }}
        />
      ))}
    </div>
  );
}
