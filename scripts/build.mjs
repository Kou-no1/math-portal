import {readFileSync,writeFileSync} from "node:fs";
import {renderPortal} from "../src/render.mjs";
const root=new URL("../",import.meta.url);
const catalog=JSON.parse(readFileSync(new URL("catalog.json",root),"utf8"));
const template=readFileSync(new URL("src/template.html",root),"utf8");
writeFileSync(new URL("index.html",root),renderPortal(catalog,template));
