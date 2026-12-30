"use strict";
Object.assign(icons,{
  print:'<path d="M6 9V3h12v6M6 18H3V9h18v9h-3M6 15h12v7H6Zm11-3h1"/>',
  play:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
  link:'<path d="M14 3h7v7M21 3 10 14M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>'
});
let currentPlan=null;
const studentPrefs=()=>({method:currentPlan.method,branch:currentPlan.branch||"Still exploring",job:currentPlan.job});
const sameRoute=()=>saved.find(it=>it.path===pathKey(current));
const stageLabel=(k,i)=>k==="degree"?"Merit / OAMDC":k==="health"?"Health admissions":guides[k].name.split(" · ")[0];
function teaserNote(ids){
  if(ids.length<3)return "";
  if(ids.length===4){
    const p=assemble(ids);
    return '<div class="metaNotes">'+(p.eng?p.branchList.length+' branch options':p.jobs.length+' job options')+' · Study resources</div>';
  }
  const methodKeys=[...new Set(options(ids).flatMap(key=>methodsFor([...ids,key])))];
  const labels=ids[2]==="engineering"?["AP EAPCET","JEE Main","More"]:methodKeys.map(stageLabel).slice(0,3);
  return '<div class="metaNotes">'+[...new Set(labels)].join(" · ")+'</div>';
}
document.addEventListener("input",e=>{
  if(e.target.id!=="filterCourses")return;
  const words=normalise(e.target.value),keys=options(current);
  let count=0;
  document.querySelectorAll("#courseList .choice").forEach((el,i)=>{
    const k=keys[i],prefix=[...current,k].join("/")+"/";
    const ok=allPaths.some(ids=>ids.join("/").startsWith(prefix)&&words.every(w=>searchIndex.get(ids.join("/")).some(t=>t===w||w.length>3&&t.startsWith(w))));
    el.hidden=!ok;if(ok)count++;
  });
  $("#courseCount").textContent=count?count+(count===1?" option":" options"):"No match. Try another subject.";
});
function roadmap(ids){
  currentPlan=assemble(ids,sameRoute()||{});
  drawPlan();
}
function lead(p){
  return `<div class="trailrow">${crumbs(p.ids.slice(0,3))}<a class="back" href="${link(p.ids.slice(0,3))}">Back</a></div>
  <section class="planTop">
  <div class="planHead"><div><div class="eyebrow">YOUR CAREER ROADMAP</div><h1>${p.title}</h1></div>
  <div class="actions">${saveButton(p.ids,true)}<button data-action="pdf" class="solid">${icon("download",19)}Download PDF</button></div></div>
  <div class="trailSteps" id="miniRoute">${shortRoute(p)}</div></section>`;
}
function shortRoute(p){
  let labels=[p.f.title.split(" · ")[0],p.ids[3]==="iit"?"JEE Main + Advanced":stageLabel(p.method),p.eng?p.degree+" · "+branches[p.branch][0]:p.degree,p.job];
  return [...new Set(labels)].map((n,i)=>`<span>${icon(["book","pen","campus","case"][i],17)}${n}</span>`).join('<i aria-hidden="true"></i>');
}
function jumpbar(p){
  return `<div class="jumps" aria-label="Roadmap sections">${[["path","list","Steps"],["work","case",p.eng?"Branches & jobs":"Jobs"],["resources","book","Study resources"],["copy","download","Save & print"]].map(([id,ic,t],i)=>`<button data-jump="${id}" class="${!i?'active':''}">${icon(ic,18)}${t}</button>`).join("")}</div>`;
}
function drawPlan(){
  const p=currentPlan;
  const school=p.f.title.split(" · ")[0];
  const topics=p.eng?"Which branch would you like?":"Which job fits you?";
  main.innerHTML=`<div class="journey">${lead(p)}${jumpbar(p)}
    <section id="path" class="chunk">
      <div class="partHead"><h2>${p.state?"How do you get a seat after "+school+"?":"Your steps after Class 10"}</h2><button data-action="edit" class="edit">${icon("pen",17)} Change choices</button></div>
      ${p.methods.length>1?`<div class="methods"><div><h3>Choose your admission route</h3><p>Check which option your college and course accept.</p></div><div class="popular">${p.methods.map(key=>`<button class="pill" data-method="${key}" aria-pressed="${key===p.method}">${methodNames[key]||stageLabel(key)}</button>`).join('')}</div></div>`:""}
      <ol class="stepsGrid">${p.sections.map(({title,body},i)=>`<li class="${i===p.sections.length-1?"end":""}"><div class="ord">${i+1}</div><div><h3>${title}</h3><p>${body}</p></div></li>`).join('')}</ol>
      ${p.state?`<button class="exampleBtn" data-action="options">${icon("bulb",21)}<span><strong>How do web options work?</strong> Try a college and branch example</span></button>`:""}
    </section>
    <section id="work" class="chunk"><h2>${topics}</h2>
      ${p.eng?`<p class="explain">Select a branch to see possible jobs and change your PDF. These are examples. Check which branches your chosen college offers.</p>
      <div class="branchGrid" id="branchChoices">${branchChoices(p)}</div>
      <div id="extraBranches">${extraBranches(p)}</div>`:""}
      <div id="jobBox">${jobBox(p)}</div>
    </section>
    <section id="resources" class="chunk"><h2>${p.guideKeys.some(k=>guides[k].paid)?"How to prepare for admission":"Where to start"}</h2>
      <p class="explain">Use the official notice for rules and dates. Lessons show how to practise. Start with the free material before spending money.</p>
      ${p.guideKeys.map(studyBlock).join("")}
      <div class="officialLinks"><h3>${icon("shield",20)} Official websites</h3>${sourceLinks(p.refs)}<p class="muted">${notice}</p></div>
    </section>
    <section id="copy" class="chunk"><h2>Keep your roadmap</h2>
    <div class="saveArea">
      <div class="tasks"><h3>My next steps</h3>${p.actions.map((a,i)=>`<label><input type="checkbox"><span id="task${i}">${a}</span></label>`).join("")}</div>
      <div class="personal">
        <div class="officeIcon">${icon("book",25)}</div><h3>My career plan</h3>
        <p id="jobCaption">${p.sub}</p>
        <p>Your PDF includes each step, job options, study links and your checked tasks. Keep a copy on your phone or print on A4 paper.</p>
        <div class="actions"><button class="solid" data-action="pdf">${icon("download",18)}Download PDF</button><button class="soft" data-action="print">${icon("print",18)}Print</button></div>
      </div>
    </div>
    <p class="backLine"><b>Another option</b> ${p.backup}</p>
    <div class="under"><a href="#explore">Explore another path</a><button data-jump="path">Back to steps</button></div></section></div>`;
  syncTabs();
}
const branchItem=(key,p)=>`<button class="subjectChoice" data-branch="${key}" aria-pressed="${key===p.branch}"><strong>${key==="Computer Science"?"Computer Science (CSE)":key}</strong>${key===p.branch?icon("check",18):""}</button>`;
function branchChoices(p){
  return p.branchList.slice(0,6).map(k=>branchItem(k,p)).join("");
}
function extraBranches(p){
  if(p.branchList.length<=6)return "";
  return `<details ${p.branchList.indexOf(p.branch)>5?'open':''}><summary>More engineering branches (${p.branchList.length-6})</summary><div class="branchGrid">${p.branchList.slice(6).map(k=>branchItem(k,p)).join("")}</div></details>`;
}
function jobBox(p){
  return `<div class="jobTitle">${p.eng?`<h3>Jobs after ${p.degree} in ${p.branch}</h3><p>What you’ll learn · ${p.focus}</p>`:`<p>${p.g.desc}</p>`}</div>
    <div class="jobPanel"><div class="jobOptions">
      <div class="eyebrow">SELECT A JOB</div>
      ${p.jobs.map((job,i)=>`<button class="jobPick" aria-pressed="${job===p.job}" data-job="${i}"><span>${job}</span>${i===0?'<small>Top pick</small>':""}</button>`).join('')}
    </div>
    <div class="jobDetail" id="jobDetail" aria-live="polite">${jobDetail(p)}</div></div>
    <div class="workPlan"><h3>From training to work</h3><p>${p.toWork}</p></div>
    <p class="qualification">Our top pick is a direct starting goal for this course. Some roles require further study, experience, registration or a recruitment exam. Check the actual vacancy.</p>`;
}
function jobDetail(p){
  return `<div class="eyebrow">${p.job===p.jobs[0]?"RECOMMENDED START":"YOUR SELECTED JOB"}</div><h3>${p.job}</h3>
    <p>${p.chosen.fit}</p><h4>Skills to build</h4><p>${p.chosen.skills}</p>
    <h4>A first project or task</h4><p>${p.chosen.project}</p>
    ${p.branch==="Computer Science"?'<a class="textLink" target="_blank" rel="noopener noreferrer" href="https://cs50.harvard.edu/x/">Free course · Harvard CS50x '+icon("link",15)+'</a>':''}`;
}
function studyLink([title,url]){return `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${title}${icon("link",15)}</a>`}
function studyBlock(k){
  const x=guides[k];
  return `<article class="studyBlock"><h3>${x.name}</h3><div class="studyGrid ${!x.paid?"duo":""}">
    <div class="studyCard first"><div class="category">${icon("check",18)} Best place to start · Free</div>${studyLink(x.free)}<p>${x.how}</p></div>
    <div class="studyCard yt"><div class="category">${icon("play",20)} Free on YouTube</div>${x.watch.map(studyLink).join("")}<p>Use these for practice. Check this year’s syllabus and dates on the official website.</p></div>
    ${x.paid?`<div class="studyCard paid"><div class="category">${icon("book",18)} Optional · Paid</div>${studyLink(x.paid)}<p>${x.why}</p></div>`:""}
  </div>${x.paid?"":'<p class="saveMoney">No paid entrance coaching is suggested for this step.</p>'}</article>`;
}
function showSeats(){
  const b=branches[currentPlan.branch][0];
  show("How seat choices work",`<p>Imagine you prefer two colleges for ${b}. Web options are your choices, in order.</p>
    <div class="fake"><strong>1. College A · ${b}</strong><strong>2. College B · ${b}</strong></div>
    <h3>At your turn, which seats are available to you?</h3>
    <div class="answers">${["Both A and B","Only College B","Neither"].map((t,i)=>`<button data-seat="${i}" aria-pressed="false">${t}</button>`).join("")}</div>
    <p id="answer" aria-live="polite">Choose an answer to see the example result.</p>
    <p class="muted">This example assumes you meet the admission rules. Actual allotment depends on rank, category, eligibility and vacancies.</p>`,"Practice example");
}
function syncTabs(){
  if(!currentPlan)return;
  const items=Array.from(document.querySelectorAll(".chunk"));
  let selected=items.filter(el=>el.getBoundingClientRect().top<128).at(-1)||items[0];
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-5)selected=items.at(-1);
  document.querySelectorAll(".jumps button").forEach(b=>b.classList.toggle("active",b.dataset.jump===selected?.id));
}
window.addEventListener("scroll",syncTabs,{passive:true});
function rememberPlan(){
  const it=sameRoute();
  if(!it)return;
  Object.assign(it,studentPrefs());
  try{localStorage.setItem(saveKey,JSON.stringify(saved))}catch{}
}
function jumpTo(id){
  document.getElementById(id)?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});
}
function handleJourney(el){
  const d=el.dataset;
  if(d.jump)return jumpTo(d.jump);
  const p=currentPlan;
  if(!p)return;
  if(d.action==="edit"){
    show("Change a choice",'<p>Choose where you want to go back. You can explore another route from there.</p><div class="answers">'+nodes(p.ids).map((n,i)=>`<a href="${link(p.ids.slice(0,i))}">${n.title}</a>`).join("")+"</div>");
  }
  if(d.seat!==undefined){
    const response=["College A is considered first because you placed it above B. You may receive your first choice.","If A is unavailable, your next choice is College B. You may receive B even though it was second.","You could get no seat in this round. Check later rounds and list other colleges you would actually attend."];
    modal.querySelectorAll("[data-seat]").forEach(b=>b.setAttribute("aria-pressed",b===el));
    $("#answer").textContent=response[Number(d.seat)];
  }
  if(d.method){
    currentPlan=assemble(current,{...studentPrefs(),method:d.method});
    rememberPlan();drawPlan();jumpTo("path");return;
  }
  if(d.branch||d.job!==undefined){
    const want={method:p.method,branch:d.branch||p.branch,job:d.branch?null:p.jobs[Number(d.job)]};
    const updated=currentPlan=assemble(current,want);
    rememberPlan();
    if(d.branch){
      document.querySelectorAll("[data-branch]").forEach(b=>{
        b.setAttribute("aria-pressed",b.dataset.branch===updated.branch);
        b.querySelector("svg")?.remove();
        if(b===el)b.insertAdjacentHTML("beforeend",icon("check",18));
      });
      $("#jobBox").innerHTML=jobBox(updated);
      if(matchMedia("(max-width: 760px)").matches)jumpTo("jobBox");
    }else{
      document.querySelectorAll("[data-job]").forEach(b=>b.setAttribute("aria-pressed",b===el));
      $("#jobDetail").innerHTML=jobDetail(updated);
      if(matchMedia("(max-width: 760px)").matches)jumpTo("jobDetail");
    }
    $("#miniRoute").innerHTML=shortRoute(updated);
    $("#jobCaption").textContent=updated.sub;
    $("#task3").textContent=updated.chosen.project;
    $("#task3").previousElementSibling.checked=false;
  }
}
function exportPlan(print){
  const p=currentPlan,checks=Array.from(document.querySelectorAll('.tasks input'),el=>el.checked);
  const url=URL.createObjectURL(new Blob([makePDF(p,checks)],{type:"application/pdf"}));
  const a=document.createElement("a");a.href=url;
  if(print){a.target="_blank";a.rel="noopener";notify("Choose Print in the PDF viewer")}
  else{a.download=("Pathly-"+p.title+"-"+(p.branch?branches[p.branch][0]+"-":"")+p.job).replace(/[^a-z0-9]+/gi,"-").replace(/-$/,"")+".pdf";notify("Your PDF is ready")}
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),180000);
}
render();
