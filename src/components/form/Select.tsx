import {
  FieldErrors,
  FieldValues,
  UseFormRegister,
  Path,
} from "react-hook-form";

interface TypeSelect<T extends FieldValues> {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  errors: FieldErrors;
  options: readonly string[] | string[];
}

export default function Select<T extends FieldValues>({
  label,
  name,
  register,
  errors,
  options,
}: TypeSelect<T>) {
  const error = errors[name];
  return (
    <>
      <div>
        <label htmlFor={name} className="form-label">
          {label}
        </label>
        <select id={name} {...register(name)} className="form-select">
          <option value="" disabled>
            請選擇{label}
          </option>
          {options.map((op) => (
            <option value={op} key={op}>
              {op}
            </option>
          ))}
        </select>
        {error && (
          <p className="invalid-feedback m-4">{String(error.message)}</p>
        )}
      </div>
    </>
  );
}
