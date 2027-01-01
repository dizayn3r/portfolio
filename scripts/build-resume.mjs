// Builds public/Shashi-Kant-Resume.pdf from the same data as the site: node scripts/build-resume.mjs
// For a copy to send with applications, set RESUME_EMAIL and RESUME_PHONE: it goes to private/, which git ignores.
// Needs Google Chrome. Set CHROME to its path if it isn't in the usual macOS place.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { metrics, profile } from "../src/data/profile.js";
import { credentials, roles } from "../src/data/career.js";
import { caseStudies } from "../src/data/projects.js";
import { layers } from "../src/data/stack.js";

const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const email = process.env.RESUME_EMAIL ?? profile.email;
const phone = process.env.RESUME_PHONE;
const isPrivate = Boolean(process.env.RESUME_EMAIL || phone);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${profile.name}, Tech Lead</title><style>
@page{size:A4;margin:13mm 15mm}*{margin:0;padding:0;box-sizing:border-box}
body{font:9.4pt/1.42 "Helvetica Neue",Arial,sans-serif;color:#16201c}a{color:inherit;text-decoration:none}
h1{font-size:25pt;letter-spacing:-.035em;line-height:1}.role{font-size:11pt;color:#056b4c;margin:5pt 0 7pt;font-weight:600}
.contact{color:#4b5652;border-bottom:1pt solid #16201c;padding-bottom:8pt}h2{font-size:11.5pt;margin:11pt 0 4pt;color:#056b4c}
h3{font-size:10pt}.row{display:flex;justify-content:space-between;gap:12pt}.row span{color:#4b5652;white-space:nowrap}
section.item{break-inside:avoid;margin-bottom:6.5pt}ul{padding-left:12pt;margin-top:2pt}p.sub{color:#4b5652}
table{border-collapse:collapse}td{vertical-align:top;padding:1.2pt 0}td:first-child{font-weight:600;padding-right:14pt;white-space:nowrap}
</style><h1>${profile.name}</h1><p class="role">Tech Lead: mobile engineering, full-stack development, engineering leadership</p>
<p class="contact">${profile.location} &nbsp; <a href="mailto:${email}">${email}</a> &nbsp; ${phone ? `<a href="tel:${phone.replace(/\s/g, "")}">${phone}</a> &nbsp; ` : ""}<a href="${profile.linkedin}">linkedin.com/in/skantin</a> &nbsp; <a href="${profile.github}">github.com/dizayn3r</a></p>
<h2>Summary</h2><p>Tech Lead with ${metrics[0].value} years in software, leading a team of ${metrics[1].value} and ${metrics[2].value} projects. Strong in Flutter and mobile architecture, with backend experience in Node.js and Django, and hands-on responsibility for AWS, CI/CD, monitoring and production releases.</p>
<h2>Experience</h2>${roles.map((r) => `<section class="item"><div class="row"><h3>${esc(r.title)}</h3><span>${r.period}</span></div><p class="sub">${esc(r.company)}</p>${list(r.did)}</section>`).join("")}
<h2>Selected projects</h2>${caseStudies.map((c) => `<section class="item"><div class="row"><h3>${c.name}</h3><span>${c.role}, ${c.since}</span></div><p>${esc(c.kind)}. ${esc(c.line)}</p><p class="sub">${c.stack.join(", ")}</p></section>`).join("")}
<h2>Technology</h2><table>${layers.map((l) => `<tr><td>${l.name}</td><td>${l.items.join(", ")}</td></tr>`).join("")}</table>
<h2>Training and education</h2><table>${credentials.map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.by)}, ${c.date}</td></tr>`).join("")}</table></html>`;

const page = join(mkdtempSync(join(tmpdir(), "resume-")), "resume.html");
const dir = resolve(import.meta.dirname, isPrivate ? "../private" : "../public");
mkdirSync(dir, { recursive: true });
const out = join(dir, profile.resume.slice(1));
writeFileSync(page, html);
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${out}`, `file://${page}`], { stdio: "ignore" });
console.log("Wrote", out);
