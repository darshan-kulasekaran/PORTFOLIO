/* Offline portfolio renderer. Reads data/data.js loaded by index.html. */
const fallback = {
  profile: {name:"Your Name",headline:"Computer Science Student | Developer",summary:"",location:"",focus:"",about:"",email:""},
  skills: [], projects: [], experience: [], socials: []
};
const data = window.PORTFOLIO_DATA || fallback;
const $ = (id) => document.getElementById(id);
const esc = (value="") => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const list = value => Array.isArray(value) ? value : String(value||"").split(/[;,|]/).map(x=>x.trim()).filter(Boolean);

function render(){
  const p=data.profile||fallback.profile;
  const initials=(p.name||"YN").trim().split(/\s+/).map(x=>x[0]).join("").slice(0,2);
  $("brand").innerHTML=`${esc(initials)}<span>.</span>`;
  $("heroName").textContent=p.name||"Your Name";
  $("heroHeadline").textContent=p.headline||"";
  $("heroSummary").textContent=p.summary||"";
  $("heroLocation").textContent=(p.location||"").toUpperCase();
  $("aboutText").textContent=p.about||p.summary||"";
  $("aboutLocation").textContent=p.location||"";
  $("aboutFocus").textContent=p.focus||"";
  $("footerName").textContent=p.name||"Your Name";
  $("emailLink").textContent=(p.email||"").trim()+" ↗";
  $("emailLink").href=p.email?`mailto:${p.email}`:"#";

  $("skillsGrid").innerHTML=(data.skills||[]).map(s=>
    `<article class="skill-card"><h3>${esc(s.category)}</h3><div class="tags">${list(s.items).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></article>`
  ).join("")||'<p class="muted">Add your skills in data/data.js.</p>';

  $("projectsGrid").innerHTML=(data.projects||[]).map((p,i)=>
    `<article class="project-card"><div class="project-top"><span class="eyebrow">${esc(p.category||"PROJECT")}</span><span class="project-index">0${i+1}</span></div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="tags">${list(p.technologies).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div>${p.link?`<a class="project-link" href="${esc(p.link)}" target="_blank" rel="noopener">View project ↗</a>`:""}</article>`
  ).join("")||'<p class="muted">Add your projects in data/data.js.</p>';

  $("experienceList").innerHTML=(data.experience||[]).map(e=>
    `<article class="timeline-item"><div class="timeline-period">${esc(e.period)}</div><div><h3>${esc(e.title)}</h3><p>${esc([e.organization,e.location].filter(Boolean).join(" · "))}</p><p>${esc(e.description)}</p></div></article>`
  ).join("")||'<p class="muted">Add education or experience in data/data.js.</p>';

  $("socialLinks").innerHTML=(data.socials||[]).map(s=>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`
  ).join("");
}

$("menuToggle").addEventListener("click",()=>{
  const nav=$("mainNav"),open=nav.classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>{
  $("mainNav").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded","false");
}));
$("year").textContent=new Date().getFullYear();
render();
