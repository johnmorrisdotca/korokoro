import "@johnmorrisdotca/korokoro/element/define";
import { createElement } from "react";

export function Table() {
  return createElement("korokoro-roller", {
    notation: "2d6",
    size: "medium",
  });
}
