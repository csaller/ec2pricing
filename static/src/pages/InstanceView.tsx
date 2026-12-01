import { useParams } from "@solidjs/router";
import { createResource, Show } from "solid-js";
import { A } from "@solidjs/router";
import styles from "./InstanceView.module.css";

interface InstanceData {
  instanceType: string;
  instanceFamily: string;
  vCPU: string;
  memory: string;
  storage: string;
  networkPerformance: string;
  operatingSystem: string;
  price: number;
}

async function fetchInstance(params: { region: string; family: string; size: string }): Promise<InstanceData> {
  const res = await fetch(`/${params.region}/${params.family}/${params.size}.json`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export default function InstanceView() {
  const params = useParams<{ region: string; family: string; size: string }>();
  const [data] = createResource(
    () => ({ region: params.region, family: params.family, size: params.size }),
    fetchInstance
  );

  return (
    <div class={styles.container}>
      <nav class={styles.breadcrumb}>
        <A href="/">Docs</A>
        <span aria-hidden="true">/</span>
        <A href={`/${params.region}/${params.family}`}>{params.region}/{params.family}</A>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{params.size}</span>
      </nav>

      <Show when={data.loading}>
        <p class={styles.loading} role="status">Loading price</p>
      </Show>

      <Show when={data.error}>
        <div class={styles.error}>
          <h2>Instance not found</h2>
          <p>We have no price for <code>{params.family}.{params.size}</code> in <code>{params.region}</code>. Check the region and instance type, then try again.</p>
          <A href="/">Back to the docs</A>
        </div>
      </Show>

      <Show when={data()}>
        {(instance) => (
          <>
            <h1 class={styles.title}>{instance().instanceType}</h1>
            <p class={styles.subtitle}>{instance().instanceFamily} in {params.region}</p>

            <p class={styles.priceLine}>
              <span class={styles.price}>${instance().price}</span>
              <span class={styles.unit}>per hour, On-Demand</span>
            </p>

            <dl class={styles.specs}>
              <div><dt>vCPU</dt><dd>{instance().vCPU}</dd></div>
              <div><dt>Memory</dt><dd>{instance().memory}</dd></div>
              <div><dt>Storage</dt><dd>{instance().storage}</dd></div>
              <div><dt>Network</dt><dd>{instance().networkPerformance}</dd></div>
              <div><dt>Operating system</dt><dd>{instance().operatingSystem}</dd></div>
            </dl>

            <p class={styles.apiLink}>
              JSON file: <a href={`/${params.region}/${params.family}/${params.size}.json`}>
                /{params.region}/{params.family}/{params.size}.json
              </a>
            </p>
          </>
        )}
      </Show>
    </div>
  );
}
