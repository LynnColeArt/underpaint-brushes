import { titles } from "./collections.mjs";
import { render } from "./ink.mjs";
const key = process.argv.splice(2, 1)[0];
if (!Object.hasOwn(titles, key))
  throw Error("Choose " + Object.keys(titles).join(", "));
await import("./" + key + ".mjs");
await render(key);
