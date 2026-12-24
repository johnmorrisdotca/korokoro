import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Table } from "./Table";

createRoot(document.querySelector("#dice")!).render(createElement(Table));
