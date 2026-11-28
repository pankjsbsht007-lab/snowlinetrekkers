export default function SectionHeading({ eyebrow, title, description, align = "center", className = "" }) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl mb-12 ${isCenter ? "mx-auto text-center" : "text-left"} ${className}`}>
      {eyebrow && (
        <p className="text-blue-600 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] text-navy-900 leading-tight">
        {title}
      </h2>
      <div className={`h-[3px] w-16 bg-blue-500 rounded-full mt-5 ${isCenter ? "mx-auto" : ""}`} />
      {description && (
        <p className="mt-5 text-navy-700/80 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
