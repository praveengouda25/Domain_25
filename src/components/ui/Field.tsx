export function Field({
  label,
  name,
  type = "text",
  required,
  className = "",
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
  maxLength?: number;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}
        {required && <span className="text-[color:var(--gold)]"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="w-full h-11 px-4 rounded-xl border border-[color:var(--input)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)] focus:border-transparent transition"
      />
    </div>
  );
}
