import { createSignal, For } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { regionGroups } from "../regions";
import styles from "./Hero.module.css";

// Instance types look like "t3a.medium": family, a dot, then size.
const INSTANCE_PATTERN = /^([a-z0-9-]+)\.([a-z0-9-]+)$/;

export default function Hero() {
  const navigate = useNavigate();
  const [region, setRegion] = createSignal("us-east-1");
  const [instance, setInstance] = createSignal("");
  const [error, setError] = createSignal("");

  const lookup = (e: SubmitEvent) => {
    e.preventDefault();
    const match = INSTANCE_PATTERN.exec(instance().trim().toLowerCase());
    if (!match) {
      setError("Enter an instance type like t3a.medium.");
      return;
    }
    setError("");
    navigate(`/${region()}/${match[1]}/${match[2]}`);
  };

  return (
    <section class={styles.hero} aria-labelledby="headline">
      <div class={styles.copy}>
        <h1 id="headline" class={styles.title}>EC2 prices as plain JSON files.</h1>
        <p class={styles.intro}>
          No auth, no rate limits, no SDK. Look up any Linux On-Demand instance
          in 34 regions. Prices refresh every day.
        </p>

        <form class={styles.form} onSubmit={lookup} noValidate>
          <div class={styles.fields}>
            <label class={styles.field}>
              <span>Region</span>
              <select value={region()} onChange={(e) => setRegion(e.currentTarget.value)}>
                <For each={regionGroups}>
                  {(group) => (
                    <optgroup label={group.name}>
                      <For each={group.regions}>{(r) => <option value={r}>{r}</option>}</For>
                    </optgroup>
                  )}
                </For>
              </select>
            </label>
            <label class={styles.field}>
              <span>Instance type</span>
              <input
                type="text"
                value={instance()}
                onInput={(e) => setInstance(e.currentTarget.value)}
                placeholder="t3a.medium"
                autocapitalize="none"
                autocomplete="off"
                spellcheck={false}
                aria-describedby="lookup-error"
              />
            </label>
          </div>
          <button type="submit" class={styles.button}>Show price</button>
          <p id="lookup-error" class={styles.error} role="alert">{error()}</p>
        </form>
      </div>

      <figure class={styles.field_drawing}>
        <svg class={styles.lines} viewBox="0 0 500 390" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#849777" stroke-dasharray="5 5" vector-effect="non-scaling-stroke">
            <path d="M30 345 429 115M57 142 312 289M132 380V10M392 380V30" />
          </g>
          <path d="M16 24h16m-8-8v16m444 334h16m-8-8v16" stroke="#344c35" fill="none" />
        </svg>
        <div class={styles.panel}>
          <pre><code>
<span class={styles.command}>curl</span> ec2pricing.com/us-east-1/t3a/medium.json{"\n"}
{"\n"}
{"{"}{"\n"}
{"  "}<span class={styles.key}>"instanceType"</span>: <span class={styles.str}>"t3a.medium"</span>,{"\n"}
{"  "}<span class={styles.key}>"vCPU"</span>: <span class={styles.str}>"2"</span>,{"\n"}
{"  "}<span class={styles.key}>"memory"</span>: <span class={styles.str}>"4 GiB"</span>,{"\n"}
{"  "}<span class={styles.key}>"price"</span>: 0.0376{"\n"}
{"}"}
          </code></pre>
        </div>
        <figcaption class={styles.caption}>Hourly price in USD, us-east-1.</figcaption>
      </figure>
    </section>
  );
}
