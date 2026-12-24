import "@johnmorrisdotca/korokoro/element/define";

const tray = document.createElement("korokoro-roller");
for (const [name, value] of Object.entries({
  notation: "2d6",
  size: "medium",
}))
  tray.setAttribute(name, value);
document.querySelector("#dice")!.append(tray);
