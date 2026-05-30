import { GSAPReveal } from "./GSAPReveal";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <GSAPReveal className={`mb-16 ${align === "center" ? "text-center" : ""}`}>
      <span className="text-mono text-accent uppercase tracking-widest text-xs">
        {label}
      </span>
      <h2 className="text-h1 mt-3">{title}</h2>
      {description && (
        <p
          className={`text-body-lg text-text-secondary mt-4 ${
            align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      )}
    </GSAPReveal>
  );
}
