import type { ParentProps } from "solid-js";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Layout(props: ParentProps) {
  return (
    <div class="page">
      <a class="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{props.children}</main>
      <Footer />
    </div>
  );
}
