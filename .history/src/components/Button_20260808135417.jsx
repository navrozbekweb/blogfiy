import { Link } from "react-router-dom";

const VARIANTS = {
  primary:npm install tailwindcss @tailwindcss/vite
    "bg-primary text-white shadow-hero hover:bg-primary-dark hover:-translate-y-0.5",
  ghost:
    "bg-white text-ink border border-line hover:border-primary hover:text-primary",
  outline:
    "bg-transparent text-ink border border-line hover:border-primary hover:text-primary",
};

const SIZES = {
  md: "px-6 py-3 text-[15px]",
  sm: "px-4 py-2 text-sm",
};

function Button({
  to,
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  className = "",
  children,
  ...rest
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(" ");

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4" />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

export default Button;
