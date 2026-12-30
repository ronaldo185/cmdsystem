const $=s=>document.querySelector(s);
$("#cards").innerHTML=S.map(([i,t,d,m])=>`<article class="card"><i data-lucide="${i}"></i><h3>${t}</h3><p>${d}</p><details><summary>Learn More</summary><p>${m}</p></details></article>`).join("");
$("select").insertAdjacentHTML("beforeend",[...S.map(s=>s[1]),"Business IT solutions","Software & licenses","Other"].map(t=>`<option>${t}</option>`).join(""));
$("#why").innerHTML=WHY.map(([i,t,d])=>`<div><i data-lucide="${i}"></i><h3>${t}</h3><p>${d}</p></div>`).join("");

const wa=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const info=[["message-circle","WhatsApp",CONFIG.whatsapp&&"+"+CONFIG.whatsapp],["mail","Business email",CONFIG.email],["map-pin","Location",CONFIG.location],["clock","Opening hours",CONFIG.hours]];
$(".info").innerHTML=info.map(([i,t,v])=>`<div><i data-lucide="${i}"></i><span><h3>${t}</h3><p>${v||"To be announced"}</p></span></div>`).join("");
$("#fc").innerHTML=info.filter(x=>x[2]).map(x=>`<p>${x[2]}</p>`).join("")||'<a href="#contact">Send us a request</a>';
$("#social").innerHTML=Object.entries(CONFIG.social).filter(x=>x[1]).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
if(CONFIG.whatsapp){const a=$("#wa");a.href=wa("Hello CMD Systems, I need technical assistance.");a.target="_blank";a.rel="noopener"}

const menu=$("#menu"),burger=$("#burger");
const toggle=o=>{menu.classList.toggle("open",o);burger.setAttribute("aria-expanded",o)};
burger.onclick=()=>toggle(!menu.classList.contains("open"));
menu.onclick=e=>{if(e.target.closest("a"))toggle(false)};
$("#priv").onclick=e=>{e.preventDefault();$("#dlg").showModal()};

$("#f").onsubmit=e=>{e.preventDefault();const f=e.target,st=$("#status");let bad;
[...f.elements].filter(x=>x.name).forEach(x=>{x.value=x.value.trim();const ok=x.checkValidity();x.setAttribute("aria-invalid",!ok);if(!ok)bad=bad||x});
if(bad){st.textContent="Please complete the highlighted fields with valid information.";bad.focus();return}
const d=Object.fromEntries(new FormData(f));
const text=`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nService: ${d.service}\n\n${d.message}`;
const links=[];
if(CONFIG.whatsapp)links.push(`<a target="_blank" rel="noopener" href="${wa(text)}">Send by WhatsApp</a>`);
if(CONFIG.email)links.push(`<a href="mailto:${CONFIG.email}?subject=Support%20request&body=${encodeURIComponent(text)}">Send by email</a>`);
st.innerHTML=links.length?"One more step to deliver your request: "+links.join(" or "):"Your request has not been sent: online contact is not set up yet."};


// Idiomas
let lang="es";try{lang=localStorage.getItem("lang")||(navigator.language.startsWith("en")?"en":"es")}catch(e){}
function tr(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){n._en??=n.nodeValue;const k=n._en.trim();n.nodeValue=lang=="es"&&Object.hasOwn(ES,k)?n._en.replace(k,()=>ES[k]):n._en}}
function setLang(l){lang=l;document.documentElement.lang=l;tr(document.body);document.querySelectorAll("#lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l==l));try{localStorage.setItem("lang",l)}catch(e){}}
document.querySelectorAll("#lang button").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
new MutationObserver(()=>tr($("#status"))).observe($("#status"),{childList:true});
setLang(lang);
if(window.lucide)lucide.createIcons();
if("IntersectionObserver"in window){document.documentElement.classList.add("js");const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}));document.querySelectorAll(".rv").forEach(x=>io.observe(x))}
