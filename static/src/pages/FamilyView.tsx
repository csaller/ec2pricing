import { useParams } from "@solidjs/router";
import { createResource, Show, For } from "solid-js";
import { A } from "@solidjs/router";
import styles from "./FamilyView.module.css";

interface Instance {
  instanceType: string;
  instanceFamily: string;
  vCPU: string;
  memory: string;
  storage: string;
  networkPerformance: string;
  operatingSystem: string;
  price: number;
}

interface FamilyData {
  family: string;
  region: string;
  instances: Instance[];
}

async function fetchFamily(params: { region: string; family: string }): Promise<FamilyData> {
  const res = await fetch(`/${params.region}/${params.family}.json`);
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json();
}

export default function FamilyView() {
  const params = useParams<{ region: string; family: string }>();
  const [data] = createResource(
    () => ({ region: params.region, family: params.family }),
    fetchFamily
  );

  return (
    <div class={styles.container}>
      <nav class={styles.breadcrumb}>
        <A href="/">Docs</A>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{params.region}/{params.family}</span>
      </nav>

      <Show when={data.loading}>
        <p class={styles.loading} role="status">Loading prices</p>
      </Show>

      <Show when={data.error}>
        <div class={styles.error}>
          <h2>Family not found</h2>
          <p>We have no prices for the <code>{params.family}</code> family in <code>{params.region}</code>. Check the region and family name, then try again.</p>
          <A href="/">Back to the docs</A>
        </div>
      </Show>

      <Show when={data()}>
        {(family) => (
          <>
            <h1 class={styles.title}>{family().family}</h1>
            <p class={styles.subtitle}>
              {family().instances.length} instances in {family().region}, sorted by price
            </p>

            <div class={styles.scroll}>
            <table class={styles.table}>
              <thead>
                <tr>
                  <th>Instance type</th>
                  <th>vCPU</th>
                  <th>Memory</th>
                  <th>Storage</th>
                  <th>Network</th>
                  <th class={styles.num}>Price per hour</th>
                </tr>
              </thead>
              <tbody>
                <For each={family().instances}>
                  {(instance) => {
                    const parts = instance.instanceType.split(".");
                    return (
                      <tr>
                        <td>
                          <A href={`/${params.region}/${parts[0]}/${parts[1]}`}>
                            {instance.instanceType}
                          </A>
                        </td>
                        <td>{instance.vCPU}</td>
                        <td>{instance.memory}</td>
                        <td>{instance.storage}</td>
                        <td>{instance.networkPerformance}</td>
                        <td class={styles.price}>${instance.price}</td>
                      </tr>
                    );
                  }}
                </For>
              </tbody>
            </table>
            </div>

            <p class={styles.apiLink}>
              JSON file: <a href={`/${params.region}/${params.family}.json`}>
                /{params.region}/{params.family}.json
              </a>
            </p>
          </>
        )}
      </Show>
    </div>
  );
}
