import { useRipple } from "@/hooks/useRipple/useRipple";
import ripple from "@/hooks/useRipple/useRipple.module.css";
import styles from "./Link.module.css";

export default function Link({ href, label }) {
  const rippleProps = useRipple();

  return (
    <a
      href={href}
      className={`${styles.a} ${ripple.rippleText}`}
      {...rippleProps}
    >
      {label}
    </a>
  );
}