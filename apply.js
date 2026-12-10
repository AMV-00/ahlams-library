/* «ملفي»: her application details, written once, each with a one-tap copy button for job forms.
   Saved in Supabase config key "profile" (RLS: only she can read it). Dobby gets it only with «جهزي تقديمي». */
(function () {
"use strict";
const A = () => window.LibApp, $ = id => document.getElementById(id);
const F = [ // key, Arabic label, English label, long text?, input type
  ["name_ar","الاسم بالعربي","Name (Arabic)"],["name_en","الاسم بالإنجليزي","Name (English)"],
  ["phone","الجوال","Phone",0,"tel"],["email","الإيميل","Email",0,"email"],["city","المدينة","City"],
  ["linkedin","رابط LinkedIn","LinkedIn link",0,"url"],["github","رابط GitHub","GitHub link",0,"url"],["cv_url","رابط سيرتي (PDF)","CV link (PDF)",0,"url"],
  ["degree","الجامعة والتخصص والمعدل","University, major and GPA"],["grad","تاريخ التخرج","Graduation date"],
  ["summary","نبذة عني (بالإنجليزي، 3 أسطر)","About me (3 lines)",1],
  ["skills","مهاراتي","Skills",1],["projects","مشاريعي ولابات سويتها","Projects and labs",1],
  ["certs","الشهادات (اللي نجحت في اختبارها بس)","Certifications (exams passed only)",1],
  ["courses","الدورات والتدريب","Courses and training",1],["experience","الخبرة والتدريب التعاوني","Experience and co-op",1],
  ["languages","اللغات","Languages"]
];
const T = {
  ar:{btn:"👤 ملفي",title:"ملفي للتقديم",hint:"اكتبيه مرة وحدة. زر «نسخ» جنب كل خانة يسرّع تعبئة النماذج، ودوبي يستخدمه بس لما تضغطين «جهزي تقديمي» على وظيفة.",
      save:"حفظ",close:"إغلاق",saved:"انحفظ ✓",err:"ما انحفظ. جربي مرة ثانية.",copy:"نسخ",empty:"فاضي"},
  en:{btn:"👤 Profile",title:"My application profile",hint:"Write it once. Copy buttons speed up job forms; Dobby only uses it when you tap «Help me apply» on a job.",
      save:"Save",close:"Close",saved:"Saved ✓",err:"Not saved. Try again.",copy:"Copy",empty:"empty"}
};
let data = null;
const L = () => T[A().lang()];

async function load() {
  if (data) return data;
  const { data: row, error } = await A().sb.from("config").select("value").eq("key", "profile").maybeSingle();
  if (error) throw error;
  data = (row && row.value) || {};
  return data;
}
/* compact text for Dobby (only filled fields, capped) */
async function text() {
  try { await load(); } catch (_) { return ""; }
  return F.filter(([k]) => (data[k] || "").trim()).map(([k, , en]) => `${en}: ${String(data[k]).trim()}`).join("\n").slice(0, 3000);
}
function paint() {
  const l = L(), lang = A().lang(), esc = A().esc;
  $("profBtn").textContent = l.btn;
  const box = $("profBox"); if (box.hidden) return;
  box.innerHTML = `<div class="prof-h"><b>${esc(l.title)}</b><p>${esc(l.hint)}</p></div>` +
    F.map(([k, ar, en, long, type]) => {
      const lab = lang === "ar" ? ar : en, v = esc(data[k] || "");
      const ctl = long ? `<textarea id="pf-${k}" rows="3" maxlength="1500">${v}</textarea>`
                       : `<input id="pf-${k}" type="${type || "text"}" maxlength="300" value="${v}"${type ? ' dir="ltr"' : ""} autocomplete="off">`;
      return `<div class="pf"><label for="pf-${k}">${esc(lab)}</label><div class="pf-row">${ctl}<button class="ghost pf-cp" type="button" data-k="${k}" aria-label="${esc(l.copy + " " + lab)}">📋 ${esc(l.copy)}</button></div></div>`;
    }).join("") +
    `<div class="pf-acts"><button class="save" type="submit">${esc(l.save)}</button><button class="ghost" type="button" id="profClose">${esc(l.close)}</button><p class="err" id="profErr" hidden></p></div>`;
}
function read() { const o = {}; for (const [k] of F) { const el = $("pf-" + k); o[k] = el ? el.value.trim() : (data[k] || ""); } return o; }

async function open() {
  const box = $("profBox");
  if (!box.hidden) { box.hidden = true; $("profBtn").setAttribute("aria-expanded", "false"); return; }
  try { await load(); } catch (_) { data = data || {}; }
  box.hidden = false; $("profBtn").setAttribute("aria-expanded", "true"); paint();
  box.scrollIntoView({ block: "start", behavior: "smooth" });
}
function init() {
  if (!$("profBtn")) return;
  $("profBtn").addEventListener("click", open);
  $("profBox").addEventListener("click", e => {
    const cp = e.target.closest(".pf-cp");
    if (cp) { const el = $("pf-" + cp.dataset.k), v = el && el.value.trim(); if (v) A().copyText(v); else A().toast(L().empty, 1500); return; }
    if (e.target.closest("#profClose")) { $("profBox").hidden = true; $("profBtn").setAttribute("aria-expanded", "false"); }
  });
  $("profBox").addEventListener("submit", async e => {
    e.preventDefault();
    const next = read();
    const { error } = await A().sb.from("config").upsert({ key: "profile", value: next });
    if (error) { $("profErr").textContent = L().err; $("profErr").hidden = false; return; }
    data = next; $("profErr").hidden = true; A().toast(L().saved, 1500);
  });
  $("lang").addEventListener("click", () => setTimeout(() => { const v = $("profBox").hidden ? null : read(); if (v) data = v; paint(); }));
  paint();
}
window.LibApply = { text, load };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
