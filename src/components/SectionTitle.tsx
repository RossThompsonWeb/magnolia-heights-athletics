interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  align?: "left" | "center";
}

export function SectionTitle({
  title,
  subtitle,
  light = false,
  align = "left",
}: SectionTitleProps) {
  return (
    <div className={`mb-10 ${align === "center" ? "text-center" : ""}`}>
      <div
        className={`mb-3 h-1 w-16 ${align === "center" ? "mx-auto" : ""} bg-crimson`}
      />
      <h2
        className={`font-display text-3xl font-bold uppercase tracking-wide md:text-4xl ${light ? "text-white" : "text-navy"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-lg ${align === "center" ? "mx-auto" : ""} ${light ? "text-white/80" : "text-gray-dark"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
