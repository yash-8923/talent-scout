(()=>{
const $=id=>document.getElementById(id),Q=s=>document.querySelector(s);
const D=window.DEMO_DATA,REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
const STEPS=[["intake","Intake"],["clarify","Clarify"],["plan","Plan"],["fetch","Fetch"],["analyse","Analyse"],["brief","Brief"]];
const CHECK='<svg viewBox="0 0 16 16"><path d="M3 8.5l3.5 3.5L13 4.5"/></svg>';
let retries=0,batches=0,tok=0,script=null,last=null;

function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function drawTrack(){const t=$("d-track");t.innerHTML="";STEPS.forEach(([k,l])=>{const li=el("li");li.dataset.s=k;li.innerHTML='<span class="node">'+CHECK+'</span>'+l+'<small></small>';t.append(li)})}
const step=k=>Q('.demo [data-s="'+k+'"]');
function mark(k,cls,note){const li=step(k);li.className=cls;if(note!=null)li.querySelector("small").textContent=note}
function activate(k){mark(k,"active");$("d-hint").textContent=k==="fetch"?"Reading postings. On the free Adzuna plan this can take a minute.":""}
function reset(){tok++;drawTrack();retries=0;batches=0;["d-ask","d-fail","d-out"].forEach(i=>$(i).hidden=true);$("d-start").hidden=false;$("d-again").hidden=true;$("d-hint").textContent="";$("d-go").disabled=false}

function onNode(ev){
  const n=ev.name;
  if(n==="intake"){mark("intake","done");return}
  if(n==="plan"){if(!step("clarify").classList.contains("done"))mark("clarify","skip","not needed");mark("plan","done");activate("fetch");return}
  if(n==="fetch"){mark("fetch","done",ev.postings+" postings"+(retries?" · broadened "+retries+"×":""));activate("analyse");return}
  if(n==="broaden"){retries++;mark("analyse","");activate("fetch");return}
  if(n==="analyse_batch"){batches++;mark("analyse","active","batch "+batches);return}
  if(n==="brief"){mark("analyse","done",batches?batches+" batches":"")}
}

/* scripted player */
const sleep=(ms,t)=>new Promise((ok,no)=>setTimeout(()=>t===tok?ok():no(),REDUCED?0:ms));
async function tail(t){
  try{
    activate("plan");await sleep(800,t);onNode({name:"plan"});
    if(script.retries){await sleep(700,t);onNode({name:"broaden"});await sleep(700,t)}else await sleep(1400,t);
    onNode({name:"fetch",postings:script.fetchPostings});
    for(let i=0;i<script.batches;i++){onNode({name:"analyse_batch"});await sleep(1200/script.batches,t)}
    onNode({name:"brief"});activate("brief");await sleep(800,t);
    show({brief:script.brief,markdown:toMd(script.brief)});
  }catch(e){}
}
async function play(t){
  try{
    activate("intake");await sleep(700,t);onNode({name:"intake"});
    if(script.questions){ask(script.questions,script.answers);return}
    await tail(t);
  }catch(e){}
}
function run(){
  const v=$("d-req").value.trim();if(v.length<3){$("d-req").focus();return}
  script=v.toLowerCase()==="data analyst, bangalore"?D.B:D.A;
  drawTrack();retries=0;batches=0;$("d-out").hidden=true;$("d-start").hidden=true;$("d-again").hidden=false;$("d-go").disabled=true;
  play(++tok);
}
function ask(qs,answers){
  mark("clarify","wait","waiting for you");$("d-hint").textContent="";
  const box=$("d-qs");box.innerHTML="";
  qs.forEach((q,i)=>{const d=el("div","q");const l=el("label",null,q);l.htmlFor="da"+i;const inp=el("input");inp.type="text";inp.id="da"+i;inp.autocomplete="off";inp.value=answers[i]||"";d.append(l,inp);box.append(d)});
  $("d-ask").hidden=false;box.querySelector("input").focus({preventScroll:true});
}
async function resume(){
  const t=tok;$("d-ask").hidden=true;mark("clarify","active");
  try{await sleep(500,t);mark("clarify","done","answered");await tail(t)}catch(e){}
}
function fail(m){$("d-failmsg").textContent=m;$("d-fail").hidden=false;$("d-hint").textContent="";$("d-again").hidden=false}

function toMd(b){
  const r=b.recommendations;
  return ["# Market brief","","## Summary",b.summary,"","## Insights",
    ...b.insights.map(i=>"- **["+i.confidence+"]** "+i.text+" _(based on "+i.postings+" postings)_"),"",
    "## Recommendations","- Job title: "+r.job_title,"- Salary band: "+r.salary_band,"- Lead the job ad with: "+r.top_skills.join(", "),"",
    "## Hiring outlook: "+b.hiring_outlook,b.outlook_reason,"","## Run notes",
    ...b.run_notes.questions_and_answers.map(x=>"- Asked: "+x),
    "- Postings fetched: "+b.run_notes.postings_fetched+"; analysed: "+b.run_notes.postings_analysed,
    ...b.run_notes.assumptions.map(x=>"- "+x),"","_Sample data for this demo, not a live run._"].join("\n");
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){
    try{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}catch(_){return false}
  }
}

function show(ev){
  const b=ev.brief,s=b.stats,r=b.recommendations,out=$("d-out");last=ev;
  STEPS.forEach(([k])=>{if(!step(k).className)mark(k,"done")});mark("brief","done");
  $("d-hint").textContent="";out.innerHTML="";
  out.append(el("p","n","Sample data for this demo, not a live run."));
  const main=el("div","stack"),side=el("div","stack");

  const c1=el("div","card fade");c1.append(el("h2",null,"Summary"),el("p",null,b.summary));
  const ob=el("div","row");ob.style.marginTop="0";ob.append(el("span","badge "+b.hiring_outlook.split(" ")[0],b.hiring_outlook),el("span","muted",b.outlook_reason));
  c1.append(ob);

  const c2=el("div","card fade");c2.append(el("h2",null,"Insights"));
  const ul=el("ul","ins");
  b.insights.forEach(i=>{const li=el("li");const t=el("div");t.append(el("b",null,i.topic),el("span","chip conf "+i.confidence,i.confidence+" confidence"));
    li.append(t,el("p",null,i.text),el("span","n","Based on "+i.postings+" postings"));ul.append(li)});
  c2.append(ul);
  if(s.top_employers&&s.top_employers.length)c2.append(el("p","n","Top hiring employers: "+s.top_employers.map(e=>e[0]+" ("+e[1]+")").join(", ")));
  main.append(c1,c2);

  const c3=el("div","card fade");c3.append(el("h2",null,"Recommendations"));
  const dl=el("dl");const add=(k,v)=>{dl.append(el("dt",null,k),el("dd",null,v))};
  add("Job title",r.job_title);add("Salary band",r.salary_band);c3.append(dl);
  if(s.pay_p25!=null){const w=s.pay_p75-s.pay_p25||1,lo=s.pay_p25-w*.6,hi=s.pay_p75+w*.6,pos=v=>((v-lo)/(hi-lo)*100)+"%";
    const rg=el("div","range"),bar=el("i"),med=el("u");bar.style.left=pos(s.pay_p25);bar.style.width=(w/(hi-lo)*100)+"%";med.style.left=pos(s.pay_median);rg.append(bar,med);
    c3.append(rg,el("p","n","Middle 50% of disclosed pay, median marked. "+Math.round(s.pay_share*100)+"% of postings disclose pay ("+s.pay_n+")."))}
  c3.append(el("h2",null,"Lead the job ad with"));
  const mx=Math.max(1,...(s.top_skills||[]).map(x=>x[1]));
  (s.top_skills||[]).slice(0,8).forEach(([name,n])=>{const d=el("div","sk");const bar=el("div","bar2"),f=el("i");bar.append(f);d.append(el("span",null,name),bar,el("span","n",String(n)));c3.append(d);requestAnimationFrame(()=>f.style.width=(n/mx*100)+"%")});
  if(!(s.top_skills||[]).length)c3.append(el("p","muted","No skills could be counted."));

  const c4=el("div","card fade");const n=b.run_notes;const d=el("details");d.open=true;d.append(el("summary",null,"Run notes"));
  const l=el("ul");[...n.questions_and_answers.map(x=>"Asked: "+x),"Postings fetched: "+n.postings_fetched+"; analysed: "+n.postings_analysed,...n.assumptions].forEach(x=>l.append(el("li",null,x)));
  d.append(l);c4.append(d);
  const act=el("div","row");const dj=el("button",null,"Download JSON"),cm=el("button",null,"Copy Markdown");
  dj.onclick=()=>{const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(b,null,2)],{type:"application/json"}));a.download="brief.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
  cm.onclick=async()=>{const ok=await copyText(ev.markdown);cm.textContent=ok?"Copied":"Copy failed";setTimeout(()=>cm.textContent="Copy Markdown",1500)};
  act.append(dj,cm);c4.append(act);
  side.append(c3,c4);

  const g=el("div","grid");g.append(main,side);out.append(g);out.hidden=false;$("d-again").hidden=false;$("d-go").disabled=false;
}
$("d-go").onclick=run;$("d-resume").onclick=resume;$("d-again").onclick=reset;$("d-retry").onclick=reset;
document.querySelectorAll(".demo [data-ex]").forEach(b=>b.onclick=()=>{$("d-req").value=b.dataset.ex;$("d-req").focus()});
$("d-req").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();run()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.closest&&e.target.closest("#d-qs"))resume()});
reset();

/* page behaviour */
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{
  const ok=await copyText(b.dataset.copy);b.textContent=ok?"Copied":"Copy failed";setTimeout(()=>b.textContent="Copy",1500)});

const route=$("route");
if(route){
  const items=[...route.children],lit=()=>items.forEach((li,i)=>setTimeout(()=>li.classList.add("lit"),REDUCED?0:i*380));
  if("IntersectionObserver" in window&&!REDUCED){
    const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();lit()}},{threshold:.25});io.observe(route);
  }else lit();
}

const shot=$("shot"),img=shot&&shot.querySelector("img");
if(img){
  const ph=()=>{shot.replaceChildren(el("div","ph","Add your recording at assets/demo.webp"))};
  img.addEventListener("error",ph);
  if(img.complete&&img.naturalWidth===0&&img.getAttribute("src"))ph();
}
})();
