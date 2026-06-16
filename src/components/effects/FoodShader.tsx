type FoodShaderProps = {
  variant?: "hero" | "section" | "menu";
  className?: string;
};

export function FoodShader({ variant = "hero", className = "" }: FoodShaderProps) {
  const gradeClass =
    variant === "hero"
      ? "food-grade-hero"
      : variant === "menu"
        ? "food-grade-menu"
        : "food-grade-section";

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className={`${gradeClass} absolute inset-0`} />
      <div className="food-shader absolute inset-0" />
      <div className="food-grain absolute inset-0" />
    </div>
  );
}
