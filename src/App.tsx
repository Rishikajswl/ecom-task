import { useRef } from "react";
import { Builder } from "./components/Builder";
import { ReviewPanel } from "./components/ReviewPanel";
import { BundleProvider } from "./state/bundle";

export default function App() {
  const reviewRef = useRef<HTMLDivElement>(null);

  return (
    <BundleProvider>
      <main className="page">
        <h1 className="page__heading">Let's get started!</h1>
        <div className="layout">
          <Builder
            onReview={() =>
              reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
          />
          <div className="review-col" ref={reviewRef}>
            <ReviewPanel />
          </div>
        </div>
      </main>
    </BundleProvider>
  );
}
