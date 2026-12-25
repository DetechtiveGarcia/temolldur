import styles from "./FormInput.module.css";
import { useId } from "react";

export default function FormInput({
  type = "text",
  label = "Pass label prop",
  field
}) {
  const id = useId();

  const { value, error, onChange, onBlur } = field;

  return (
    <label htmlFor={id} className={styles.label}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        className={styles.input}
        onChange={(e) => onChange(e)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
      />
      {error && <small className={styles.error}>{error}</small>}
    </label>
  );
}
