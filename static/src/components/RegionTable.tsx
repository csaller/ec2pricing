import { For } from "solid-js";
import { regionGroups } from "../regions";
import styles from "./RegionTable.module.css";

export default function RegionTable() {
  return (
    <div class={styles.grid}>
      <For each={regionGroups}>
        {(group) => (
          <div class={styles.group}>
            <h3 class={styles.groupTitle}>{group.name}</h3>
            <ul class={styles.regions}>
              <For each={group.regions}>{(r) => <li>{r}</li>}</For>
            </ul>
          </div>
        )}
      </For>
    </div>
  );
}
