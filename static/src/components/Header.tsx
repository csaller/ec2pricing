import { A } from "@solidjs/router";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header class={styles.header}>
      <A href="/" class={styles.logo} aria-label="ec2pricing home">
        <img src="/mark.svg" alt="" width="32" height="32" />
        ec2pricing.
      </A>
      <nav class={styles.nav} aria-label="Main">
        <A href="/" end>Docs</A>
        <a href="https://github.com/csaller/ec2pricing" target="_blank" rel="noopener noreferrer">
          Source
        </a>
      </nav>
    </header>
  );
}
