import LearningMapLink from "./learning-map-link";

export default function Footer() {
  return (
    <footer className="py-6 text-center text-sm text-foreground/50">
      <p className="mb-2">
        <LearningMapLink />
      </p>
      &copy; 2026 PTalk. All rights reserved.
    </footer>
  );
}
