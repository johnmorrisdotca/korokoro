import "@johnmorrisdotca/korokoro/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("korokoro-roller", {
    notation: "2d6",
    size: "medium",
  }),
}).mount("#dice");
