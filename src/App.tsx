import { MotionConfig } from "motion/react";
import { Header } from "./components/layout/Header";
import { Hero } from "./components/hero/Hero";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
      </main>
    </MotionConfig>
  );
}
