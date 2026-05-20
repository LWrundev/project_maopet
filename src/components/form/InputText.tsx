import {
  FieldErrors,
  UseFormRegister,
  FieldValues,
  Path,
} from "react-hook-form";

interface TypeFormInput<T extends FieldValues> {
  label?: string;
  name: Path<T>;
  type?: string;
  placeholder?: string;
  register: UseFormRegister<T>;
  errors: FieldErrors;
}

export default function InputText<T extends FieldValues>({
  label,
  name,
  type,
  placeholder,
  register,
  errors,
}: TypeFormInput<T>) {
  const error = errors[name];
  return (
    <>
      <div>
        <label htmlFor={name} className="form-label">
          {label}
        </label>
        <input
          type={type}
          id={name}
          className={`form-control ${error ? "is-invalid" : ""}`}
          {...register(name)}
          autoComplete={name}
        />
        {error && (
          <p className="invalid-feedback m-4">{String(error.message)}</p>
        )}
      </div>
    </>
  );
}
