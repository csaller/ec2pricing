import { A } from "@solidjs/router";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div class={styles.container}>
      <h1 class={styles.code}>404</h1>
      <p class={styles.lead}>This endpoint does not exist.</p>
      <p>
        Valid paths look like <code>{`/{region}/{family}/{size}.json`}</code>
      </p>
      <p>
        <A href="/">Read the docs</A>
      </p>
      <pre class={styles.examples}>{`curl https://ec2pricing.com/us-east-1/t3a/medium.json
curl https://ec2pricing.com/eu-west-1/c7g.json
curl https://ec2pricing.com/index.json`}</pre>
    </div>
  );
}
