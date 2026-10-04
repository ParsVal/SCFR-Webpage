import { Input } from './input';
export function FormField({
  label,
  error,
  help,
  id,
  ...props
}: React.ComponentProps<typeof Input> & {
  label: string;
  id: string;
  error?: string;
  help?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        aria-invalid={!!error}
        aria-describedby={`${id}-error${help ? ` ${id}-help` : ''}`}
        {...props}
      />
      {help && (
        <p id={`${id}-help`} className="field-help">
          {help}
        </p>
      )}
      <p className="field-error" id={`${id}-error`}>
        {error}
      </p>
    </div>
  );
}
