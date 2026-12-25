import styles from "./FormInput.module.css";
import { useId } from "react";

export default function FormInput({
  type = "text",
  value,
  label = "Pass label prop",
  onChange,
}) {
  const id = useId();

  if (!onChange) {
    return <p>onChange-function missing</p>;
  }

  if (typeof onChange !== "function") {
    return <p>onChange prop is not of a function</p>;
  }

  return (
    <label htmlFor={id} className={styles.label}>
      {label}
      <input
        id={id}
        type={type}
        value={value}
        className={styles.input}
        onChange={(e) => onChange(e)}
      />
    </label>
  );
}
