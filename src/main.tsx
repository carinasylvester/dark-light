import { flushSync } from "react-dom";
import {
  ConsentDemo,
  ChoiceDemo,
  PricingDemo,
  UrgencyDemo,
  PreferencesDemo,
  MicrocopyDemo,
} from "./decisions";
import {
  CancellationDemo,
  FormDemo,
  AccessibilityDemo,
  NewsletterDemo,
} from "./tasks";
import { ImpactSummary } from "./summary";
import { createRoot } from "react-dom/client";
import { Header, Hero, useDark } from "./ui";
import "./style.css";
function App() {
  return (
    <div className={useDark() ? "dark" : "light"}>
      <Header />
      <main id="main">
        <Hero />
        <ConsentDemo />
        <ChoiceDemo />
        <PricingDemo />
        <UrgencyDemo />
        <PreferencesDemo />
        <MicrocopyDemo />
        <CancellationDemo />
        <FormDemo />
        <AccessibilityDemo />
        <NewsletterDemo />
        <ImpactSummary />
      </main>
    </div>
  );
}
flushSync(() => createRoot(document.getElementById("root")!).render(<App />));
if (location.hash) {
  requestAnimationFrame(async () => {
    await document.fonts.ready;
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
}
