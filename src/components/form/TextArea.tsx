import {
  FieldErrors,
  FieldValues,
  UseFormRegister,
  Path,
} from "react-hook-form";

interface TypeTextArea<T extends FieldValues> {
  label: string;
  name: Path<T>;
  placeholder?: string;
  rows?: number;
  register: UseFormRegister<T>;
  errors: FieldErrors;
}

export default function TextArea<T extends FieldValues>({
  label,
  name,
  placeholder,
  register,
  errors,
}: TypeTextArea<T>) {
  const error = errors[name];
  return (
    <>
      <div>
        <label htmlFor={name} className="form-label">
          {label}
        </label>
        <textarea
          {...register(name)}
          id={name}
          placeholder={placeholder}
          className={`form-control ${error ? "is-invalid" : ""}`}
        ></textarea>
        {error && (
          <p className="invalid-feedback m-4">{String(error.message)}</p>
        )}
      </div>
    </>
  );
}
