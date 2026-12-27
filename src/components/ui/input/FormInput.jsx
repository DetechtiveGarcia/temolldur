import styles from "./FormInput.module.css";
import { useId } from "react";

export default function FormInput({
  type = "text",
  label = "Pass label prop",
  field,
}) {
  const id = useId();
  
  if (!field) {
    console.error("FormInput.jsx: check field prop.");
    return;
  }

  const { value, error, onChange, onBlur } = field;

  return (
    <label htmlFor={id} className={styles.label}>
      <span className={styles.field}>
        <input
          id={id}
          type={type}
          value={value}
          placeholder=" "
          className={styles.input}
          onChange={(e) => onChange(e)}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
        />
        <span className={styles.labelText}>{label}</span>
        <span className={styles.line} />
      </span>
      {error && <small className={styles.error}>{error}</small>}
    </label>
  );
}
