// Bind the deployment to the intended browser origin. This is a deployment guard, not an authorization boundary.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
const root=process.argv[2];
if(!root)throw Error("Expected built TEST directory");
const file=path.join(root,"config.js");
const original=fs.readFileSync(file,"utf8");
const ctx={window:{}};
vm.runInNewContext(original,ctx);
const cfg=ctx.window.TRUMMPLANER_CONFIG;
const origin="https://rhtflow-staging.github.io";
assert.equal(cfg.supabaseUrl,"https://cpycfxolqpidfjbhhsmr.supabase.co");
assert.equal(cfg.staging,true);
assert.match(cfg.supabasePublishableKey,/^sb_publishable_/);
const guarded='window.TRUMMPLANER_CONFIG = location.origin === '+JSON.stringify(origin)+' ? '+JSON.stringify(cfg)+' : {};\n';
fs.writeFileSync(file,guarded);
for(const host of [origin,"https://trummcardsgit.github.io","https://example.invalid","http://rhtflow-staging.github.io"]){
 const sandbox={window:{},location:{origin:host}};
 vm.runInNewContext(guarded,sandbox);
 assert.equal(Boolean(sandbox.window.TRUMMPLANER_CONFIG.supabaseUrl),host===origin);
}
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
assert.ok(html.includes("https://cpycfxolqpidfjbhhsmr.supabase.co"));
assert.ok(!html.includes("ilmwoapvcluoravpsrjv.supabase.co"));
const manifest=JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
for(const field of ["start_url","scope"]){assert.equal(new URL(manifest[field]||"./",origin+"/").origin,origin);}
console.log("Verified: TEST database only; exact HTTPS host required; production origin rejected; separate PWA origin");
