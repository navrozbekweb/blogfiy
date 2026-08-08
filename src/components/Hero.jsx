function Hero({ eyebrow, title, description, actions, align = "left" }) {
  return (
    <section className={`pt-14 sm:pt-16 pb-10 ${align === "center" ? "text-center" : ""}`}>
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        <div className={align === "center" ? "mx-auto max-w-[640px]" : "max-w-[640px]"}>
          {eyebrow && (
            <p className="text-[13px] font-semibold tracking-[0.08em] uppercase text-primary mb-3">{eyebrow}</p>
          )}
          <h1 className="font-display font-semibold text-[32px] sm:text-5xl leading-tight">{title}</h1>
          {description && <p className="mt-4 text-lg text-ink-soft leading-relaxed">{description}</p>}
          {actions && <div className="mt-7 flex gap-3 flex-wrap">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

export default Hero;
