import fs from "fs";
const src = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
const js = src.split("<script>")[1].split("</script>")[0];
const core = js.split("// ================= UI =================")[0];
const samples = "const SAMPLES = " + js.split("const SAMPLES = ")[1].split("};")[0] + "};";
const f = new Function(core + "\n" + samples + "\nreturn {rewrite, strip, stats, SAMPLES};");
const {rewrite, strip, stats, SAMPLES} = f();
const corpus = fs.readFileSync(new URL("./corpus.txt", import.meta.url), "utf8").trim().split("\n");
const which = process.argv[2] || "all";
if (which !== "corpus") for (const [k,t] of Object.entries(SAMPLES)) { const p = strip(rewrite(t).marked); console.log(`== ${k} ${stats(t).grade.toFixed(1)} -> ${stats(p).grade.toFixed(1)}\n${p}\n`); }
if (which !== "samples") corpus.forEach((t,i)=>{ const p = strip(rewrite(t).marked); console.log(`${String(i+1).padStart(2)}. ${p}`); });
