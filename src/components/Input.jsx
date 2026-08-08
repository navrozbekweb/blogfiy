function Input({ label, id, className = "", ...rest }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink-soft mb-1.5">
          {label}
        </label>
      )}
      <input
        id={id}
        className="w-full rounded-full border border-line bg-white px-5 py-2.5 text-[15px] text-ink placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
        {...rest}
      />
    </div>
  );
}

export default Input;
