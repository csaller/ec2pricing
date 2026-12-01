import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer class={styles.footer}>
      <p>
        MIT License. Prices come from the AWS EC2 Pricing API and refresh daily at 06:00 UTC.
      </p>
      <p>
        A project by{" "}
        <a href="https://boringly.dev" target="_blank" rel="noopener noreferrer">
          <strong>boringly.</strong>
        </a>
      </p>
    </footer>
  );
}
