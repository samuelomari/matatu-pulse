import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {pool} from "./db.js";
const here=path.dirname(fileURLToPath(import.meta.url));
try{const sql=fs.readFileSync(path.resolve(here,"../../sql/schema.sql"),"utf8");await pool.query(sql);console.log("MatatuPulse schema ready.");}catch(e){console.error("Database initialisation failed:",e.message);process.exitCode=1;}finally{await pool.end();}
