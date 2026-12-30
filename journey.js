"use strict";
Object.assign(icons,{
  print:'<path d="M6 9V3h12v6M6 18H3V9h18v9h-3M6 15h12v7H6Zm11-3h1"/>',
  play:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
  link:'<path d="M14 3h7v7M21 3 10 14M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>'
});
let currentPlan=null;
const studentPrefs=()=>({method:currentPlan.method,branch:currentPlan.branch||"Still exploring",job:currentPlan.job});
const sameRoute=()=>saved.find(it=>it.path===pathKey(current));
function teaserNote(ids){
  if(ids.length<3)return "";
  if(ids.length===4){
    const p=assemble(ids);
    return '<div class="metaNotes">'+(p.eng?t("teaserBranchOptions",{n:p.branchList.length}):t("teaserJobOptions",{n:p.jobs.length}))+' · '+t("teaserStudyResources")+'</div>';
  }
  const methodKeys=[...new Set(options(ids).flatMap(key=>methodsFor([...ids,key])))];
  const labels=ids[2]==="engineering"?[tStageLabel("state"),tStageLabel("jee"),t("teaserMore")]:methodKeys.map(tStageLabel).slice(0,3);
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
  $("#courseCount").textContent=count?t(count===1?"optionOne":"optionsCount",{n:count}):t("noCourseMatch");
});
function roadmap(ids){
  currentPlan=assemble(ids,sameRoute()||{});
  drawPlan();
}
function lead(p){
  return `<div class="trailrow">${crumbs(p.ids.slice(0,3))}<a class="back" href="${link(p.ids.slice(0,3))}">${t("back")}</a></div>
  <section class="planTop">
  <div class="planHead"><div><div class="eyebrow">${t("roadmapEyebrow")}</div><h1>${p.title}</h1></div>
  <div class="actions">${saveButton(p.ids,true)}<button data-action="pdf" class="solid">${icon("download",19)}${t("downloadPdf")}</button></div></div>
  <div class="trailSteps" id="miniRoute">${shortRoute(p)}</div></section>`;
}
function shortRoute(p){
  let labels=[p.f.title.split(" · ")[0],p.ids[3]==="iit"?t("shortRouteJeeBoth"):tStageLabel(p.method),p.eng?p.degree+" · "+tBranchCode(p.branch):p.degree,tJobName(p.job)];
  return [...new Set(labels)].map((n,i)=>`<span>${icon(["book","pen","campus","case"][i],17)}${n}</span>`).join('<i aria-hidden="true"></i>');
}
function jumpbar(p){
  return `<div class="jumps" aria-label="${esc(t("roadmapSectionsAria"))}">${[["path","list",t("jumpSteps")],["work","case",p.eng?t("jumpBranchesJobs"):t("jumpJobs")],["resources","book",t("jumpResources")],["copy","download",t("jumpSavePrint")]].map(([id,ic,label],i)=>`<button data-jump="${id}" class="${!i?'active':''}">${icon(ic,18)}${label}</button>`).join("")}</div>`;
}
function drawPlan(){
  const p=currentPlan;
  const school=p.f.title.split(" · ")[0];
  const topics=p.eng?t("whichBranch"):t("whichJob");
  main.innerHTML=`<div class="journey">${lead(p)}${jumpbar(p)}
    <section id="path" class="chunk">
      <div class="partHead"><h2>${p.state?t("stepsHeadingState",{school}):t("stepsHeadingDefault")}</h2><button data-action="edit" class="edit">${icon("pen",17)} ${t("changeChoices")}</button></div>
      ${p.methods.length>1?`<div class="methods"><div><h3>${t("chooseAdmissionRoute")}</h3><p>${t("chooseAdmissionRouteDesc")}</p></div><div class="popular">${p.methods.map(key=>`<button class="pill" data-method="${key}" aria-pressed="${key===p.method}">${tMethodName(key)}</button>`).join('')}</div></div>`:""}
      <ol class="stepsGrid">${p.sections.map(({title,body},i)=>`<li class="${i===p.sections.length-1?"end":""}"><div class="ord">${i+1}</div><div><h3>${title}</h3><p>${body}</p></div></li>`).join('')}</ol>
      ${p.state?`<button class="exampleBtn" data-action="options">${icon("bulb",21)}<span><strong>${t("howWebOptionsTitle")}</strong> ${t("howWebOptionsSub")}</span></button>`:""}
    </section>
    <section id="work" class="chunk"><h2>${topics}</h2>
      ${p.eng?`<p class="explain">${t("branchExplain")}</p>
      <div class="branchGrid" id="branchChoices">${branchChoices(p)}</div>
      <div id="extraBranches">${extraBranches(p)}</div>`:""}
      <div id="jobBox">${jobBox(p)}</div>
    </section>
    <section id="resources" class="chunk"><h2>${p.guideKeys.some(k=>guides[k].paid)?t("howToPrepare"):t("whereToStart")}</h2>
      <p class="explain">${t("resourcesExplain")}</p>
      ${p.guideKeys.map(studyBlock).join("")}
      <div class="officialLinks"><h3>${icon("shield",20)} ${t("officialWebsites")}</h3>${sourceLinks(p.refs)}<p class="muted">${getNotice()}</p></div>
    </section>
    <section id="copy" class="chunk"><h2>${t("keepYourRoadmap")}</h2>
    <div class="saveArea">
      <div class="tasks"><h3>${t("myNextSteps")}</h3>${p.actions.map((a,i)=>`<label><input type="checkbox"><span id="task${i}">${a}</span></label>`).join("")}</div>
      <div class="personal">
        <div class="officeIcon">${icon("book",25)}</div><h3>${t("myCareerPlan")}</h3>
        <p id="jobCaption">${p.sub}</p>
        <p>${t("pdfIncludesDesc")}</p>
        <div class="actions"><button class="solid" data-action="pdf">${icon("download",18)}${t("downloadPdf")}</button><button class="soft" data-action="print">${icon("print",18)}${t("print")}</button></div>
      </div>
    </div>
    <p class="backLine"><b>${t("anotherOption")}</b> ${p.backup}</p>
    <div class="under"><a href="#explore">${t("exploreAnotherPath")}</a><button data-jump="path">${t("backToSteps")}</button></div></section></div>`;
  syncTabs();
}
const branchItem=(key,p)=>`<button class="subjectChoice" data-branch="${key}" aria-pressed="${key===p.branch}"><strong>${key==="Computer Science"?t("cseDisplay"):tBranchName(key)}</strong>${key===p.branch?icon("check",18):""}</button>`;
function branchChoices(p){
  return p.branchList.slice(0,6).map(k=>branchItem(k,p)).join("");
}
function extraBranches(p){
  if(p.branchList.length<=6)return "";
  return `<details ${p.branchList.indexOf(p.branch)>5?'open':''}><summary>${t("moreBranches",{n:p.branchList.length-6})}</summary><div class="branchGrid">${p.branchList.slice(6).map(k=>branchItem(k,p)).join("")}</div></details>`;
}
function jobBox(p){
  return `<div class="jobTitle">${p.eng?`<h3>${t("jobsAfterDegree",{degree:p.degree,branch:tBranchName(p.branch)})}</h3><p>${t("whatYouWillLearn",{focus:p.focus})}</p>`:`<p>${p.g.desc}</p>`}</div>
    <div class="jobPanel"><div class="jobOptions">
      <div class="eyebrow">${t("selectAJob")}</div>
      ${p.jobs.map((job,i)=>`<button class="jobPick" aria-pressed="${job===p.job}" data-job="${i}"><span>${tJobName(job)}</span>${i===0?'<small>'+t("topPick")+'</small>':""}</button>`).join('')}
    </div>
    <div class="jobDetail" id="jobDetail" aria-live="polite">${jobDetail(p)}</div></div>
    <div class="workPlan"><h3>${t("fromTrainingToWork")}</h3><p>${p.toWork}</p></div>
    <p class="qualification">${t("qualificationNote")}</p>`;
}
function jobDetail(p){
  return `<div class="eyebrow">${p.job===p.jobs[0]?t("recommendedStart"):t("yourSelectedJob")}</div><h3>${tJobName(p.job)}</h3>
    <p>${p.chosen.fit}</p><h4>${t("skillsToBuild")}</h4><p>${p.chosen.skills}</p>
    <h4>${t("firstProjectOrTask")}</h4><p>${p.chosen.project}</p>
    ${p.branch==="Computer Science"?'<a class="textLink" target="_blank" rel="noopener noreferrer" href="https://cs50.harvard.edu/x/">'+t("freeCourseCs50")+' '+icon("link",15)+'</a>':''}`;
}
function studyLink([title,url]){return `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${title}${icon("link",15)}</a>`}
function studyBlock(k){
  const x=tGuide(k);
  return `<article class="studyBlock"><h3>${x.name}</h3><div class="studyGrid ${!x.paid?"duo":""}">
    <div class="studyCard first"><div class="category">${icon("check",18)} ${t("bestPlaceFree")}</div>${studyLink(x.free)}<p>${x.how}</p></div>
    <div class="studyCard yt"><div class="category">${icon("play",20)} ${t("freeOnYouTube")}</div>${x.watch.map(studyLink).join("")}<p>${t("ytPracticeNote")}</p></div>
    ${x.paid?`<div class="studyCard paid"><div class="category">${icon("book",18)} ${t("optionalPaid")}</div>${studyLink(x.paid)}<p>${x.why}</p></div>`:""}
  </div>${x.paid?"":'<p class="saveMoney">'+t("noPaidCoaching")+'</p>'}</article>`;
}
function showSeats(){
  const b=tBranchCode(currentPlan.branch);
  show(t("seatsModalTitle"),`<p>${t("seatsModalIntro",{b})}</p>
    <div class="fake"><strong>${t("seatsCollegeA",{b})}</strong><strong>${t("seatsCollegeB",{b})}</strong></div>
    <h3>${t("seatsQuestion")}</h3>
    <div class="answers">${[t("seatsOpt0"),t("seatsOpt1"),t("seatsOpt2")].map((lbl,i)=>`<button data-seat="${i}" aria-pressed="false">${lbl}</button>`).join("")}</div>
    <p id="answer" aria-live="polite">${t("seatsPrompt")}</p>
    <p class="muted">${t("seatsDisclaimer")}</p>`,t("seatsModalCaption"));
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
    show(t("changeChoiceTitle"),`<p>${t("changeChoiceBody")}</p><div class="answers">`+tNodes(p.ids).map((n,i)=>`<a href="${link(p.ids.slice(0,i))}">${n.title}</a>`).join("")+"</div>");
  }
  if(d.seat!==undefined){
    const response=[t("seatsRes0"),t("seatsRes1"),t("seatsRes2")];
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
  if(print){a.target="_blank";a.rel="noopener";notify(t("toastPrintViewer"))}
  else{
    const suffix=currentLang!=="en"?"-"+currentLang:"";
    a.download=("Pathly-"+p.enTitle+"-"+(p.branch?branches[p.branch][0]+"-":"")+p.job+suffix).replace(/[^a-z0-9]+/gi,"-").replace(/-$/,"")+".pdf";
    notify(t("toastPdfReady"));
  }
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),180000);
}
render();
