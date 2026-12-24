import { type Roll, parseNotation, roll, seededSource } from "@johnmorrisdotca/korokoro";

const spec = parseNotation("2d6+3");
if (spec === null) throw new Error("The notation cannot be rolled");
const result: Roll = roll(spec, seededSource("first-table"), 0);
console.log(result.faces.length, result.total === result.faces[0]! + result.faces[1]! + 3);
