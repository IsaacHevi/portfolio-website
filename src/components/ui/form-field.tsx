import type { ComponentPropsWithoutRef, ReactNode } from "react";

type FieldProps = { label: string; error?: string } & (
  | ({ multiline?: false } & ComponentPropsWithoutRef<"input">)
  | ({ multiline: true } & ComponentPropsWithoutRef<"textarea">)
);

export function FieldLayout({
  id, label, required, error, children,
}: { id: string; label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}{required && <span className="field-required"> (required)</span>}</label>
      {children}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

export function FormField(props: FieldProps) {
  const id = props.id ?? `inquiry-${props.name}`;
  const validation = {
    id,
    "aria-invalid": props.error ? true : undefined,
    "aria-describedby": props.error ? `${id}-error` : props["aria-describedby"],
  };

  if (props.multiline) {
    const { label, error, multiline: _multiline, ...field } = props;
    return (
      <FieldLayout id={id} label={label} required={field.required} error={error}>
        <textarea {...field} {...validation} />
      </FieldLayout>
    );
  }

  const { label, error, multiline: _multiline, ...field } = props;
  return (
    <FieldLayout id={id} label={label} required={field.required} error={error}>
      <input {...field} {...validation} />
    </FieldLayout>
  );
}
