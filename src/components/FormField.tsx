import type { ComponentProps } from "react";
import type { ContactField } from "@/lib/contactRequest";

type FormFieldProps = {
  name: ContactField;
  label: string;
  error?: string;
  hint?: string;
  multiline?: boolean;
  className?: string;
} & Pick<ComponentProps<"input">, "type" | "autoComplete" | "inputMode" | "maxLength">;

export default function FormField({ name, label, error, hint, multiline, className = "", ...inputProps }: FormFieldProps) {
  const describedBy = [error && `${name}-error`, hint && `${name}-hint`].filter(Boolean).join(" ") || undefined;
  const shared = {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    // 16 px sur téléphone, sinon Safari zoome sur le champ au toucher.
    className: `block w-full rounded-lg bg-surface px-3 text-[16px] leading-5 text-ink shadow-ring transition-shadow hover:shadow-ring-strong focus-visible:outline-offset-0 aria-invalid:shadow-[0_0_0_1px_var(--color-danger)] md:text-body ${multiline ? "min-h-32 py-3" : "h-12"}`,
  };

  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={name} className="mb-2 block text-body font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} rows={6} maxLength={inputProps.maxLength} />
      ) : (
        <input {...shared} {...inputProps} />
      )}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-small text-danger">
          {error}
        </p>
      )}
      {hint && (
        <p id={`${name}-hint`} className="mt-2 text-small text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}
