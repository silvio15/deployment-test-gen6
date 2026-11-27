import "../css/style.css";

import { header } from "./header.js";
import { footer } from "../js/footer.js";
import { greet } from "../js/utils.js";

document.getElementById("app").innerHTML = `
    ${header()}
    ${greet("Studenti")}
    ${footer()}
`;
