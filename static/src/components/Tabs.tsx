import { createSignal, For, type JSX } from "solid-js";
import styles from "./Tabs.module.css";

interface Tab {
  id: string;
  label: string;
  content: () => JSX.Element;
}

interface TabsProps {
  tabs: Tab[];
}

export default function Tabs(props: TabsProps) {
  const [active, setActive] = createSignal(props.tabs[0]?.id ?? "");

  return (
    <div>
      <div class={styles.tabs} role="tablist">
        <For each={props.tabs}>
          {(tab) => (
            <button
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={active() === tab.id}
              aria-controls={`panel-${tab.id}`}
              class={`${styles.tab} ${active() === tab.id ? styles.active : ""}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          )}
        </For>
      </div>
      <For each={props.tabs}>
        {(tab) => (
          <div
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            hidden={active() !== tab.id}
          >
            {tab.content()}
          </div>
        )}
      </For>
    </div>
  );
}
