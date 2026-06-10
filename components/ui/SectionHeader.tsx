import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  titleHighlight?: string;   // word(s) inside title to render in green gradient
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;           // true = dark text (for light bg sections)
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  titleHighlight,
  subtitle,
  align = "center",
  light = false,
  className,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  // Inject gradient span around the highlight word(s) in the title
  const renderTitle = () => {
    if (!titleHighlight) return title;
    const parts = title.split(titleHighlight);
    return (
      <>
        {parts[0]}
        <span className="text-gradient">{titleHighlight}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={cn("flex flex-col gap-3", alignClass, className)}>
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full",
            light
              ? "bg-brand-primary/10 text-brand-primary"
              : "glass text-brand-primary"
          )}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
          {eyebrow}
        </span>
      )}

      <h2
        className={cn(
          "text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight",
          light ? "text-brand-secondary" : "text-brand-white"
        )}
      >
        {renderTitle()}
      </h2>

      {/* Decorative underbar */}
      <div
        className={cn(
          "h-1 w-14 rounded-full bg-brand-primary",
          align === "center" ? "mx-auto" : "ml-0"
        )}
      />

      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg leading-relaxed max-w-2xl",
            light ? "text-brand-muted" : "text-brand-muted",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
