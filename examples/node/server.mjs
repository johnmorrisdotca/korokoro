import { expectedTotal, parseNotation } from "@johnmorrisdotca/korokoro";

const spec = parseNotation("2d6+3");
console.log(spec === null ? "cannot be rolled" : expectedTotal(spec));
