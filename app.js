"use strict";
const icons={
  compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16.6 7.4-2.8 6.4-6.4 2.8 2.8-6.4Z"/>',
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/>',
  bookmark:'<path d="M5.5 4.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2V21l-6.5-4.2L5.5 21Z"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4 2.3c-1 .6-1.4 1.1-1.4 2M12 17h.01"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.5 2"/>',
  spark:'<path d="m10.3 4.6 1.9 5a3 3 0 0 0 1.6 1.7l5 1.9-5 1.9a3 3 0 0 0-1.6 1.6l-1.9 5-1.9-5a3 3 0 0 0-1.6-1.6l-5-1.9 5-1.9a3 3 0 0 0 1.6-1.7Z"/><path d="M18 1.7v6m-3-3h6m-1 12.6v4m-2-2h4"/>',
  route:'<circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.5 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9.5"/>',
  case:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M2 12q10 4 20 0m-10 1v3"/>',
  campus:'<path d="m2 9 10-6 10 6v1H2Zm3 4v5m4.7-5v5m4.6-5v5m4.7-5v5M2 21h20"/>',
  pulse:'<path d="M4 12Q0 6 5 3.8 9 2 12 6q3-4 7-2.2c5 2.2 3 7-1 11L12 21l-5-5M2 13h6l2-4 3 7 2-4h6"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 10-13h-8Z"/>',
  chart:'<path d="M3 3v18h18M8 16v-5m5 5V6m5 10V9"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3 3 0 0 1 0 6m2 4q4 0 4 5"/>',
  pen:'<path d="m3 21 1-5L17 3q1-1 3 1t1 3L8 20Zm12-16 4 4M4 16l4 4M12 21h9"/>',
  screen:'<rect x="3" y="4" rx="2" width="18" height="13"/><path d="M12 17v4m-4 0h8"/>',
  gear:'<path d="m9 4 1-2h4l1 2 2 1 2-.5 2 3.5-1.5 2 .5 2-.5 2 1.5 2-2 3.5-2-.5-2 1-1 2h-4l-1-2-2-1-2 .5L3 16l1.5-2L4 12l.5-2L3 8l2-3.5 2 .5Z"/><circle cx="12" cy="12" r="3.2"/>',
  pin:'<path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  atom:'<ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r=".7"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9Z"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  flask:'<path d="M8 3h8m-6 0v6L4 19q-1 2 1.5 2h13Q21 21 20 19L14 9V3M8 13h8"/>',
  leaf:'<path d="M4 18C-1 6 12 7 20 3q3 20-16 15Zm-2 4 12-11"/>',
  shield:'<path d="M12 2q4 3 8 3v7q0 6-8 10-8-4-8-10V5q4 0 8-3Z"/><path d="m8 12 3 3 5-6"/>',
  scale:'<path d="M12 3v18m-5 0h10M3 6h18M5 6l-3 8q3 3 6 0Zm14 0-3 8q3 3 6 0Z"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
  bulb:'<path d="M8 16c0-3-3-4-3-8a7 7 0 0 1 14 0c0 4-3 5-3 8Zm1 3h6m-5 3h4"/>'
};
const icon=(name,size=20)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const $=s=>document.querySelector(s);
const main=$("#main"), modal=$("#modal"), toast=$("#toast");
const pathKey=ids=>ids.join("/");
const link=ids=>"#explore"+(ids.length?"/"+pathKey(ids):"");
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const getIDs=k=>k.split('/').filter(Boolean);
const saveKey="pathly:saved:v1";
let saved=[],current=[],page="explore",filter="",search="",quiz=[],toastTimer;
try{
  const items=JSON.parse(localStorage.getItem(saveKey)||"[]");
  if(Array.isArray(items))saved=items.filter(it=>it&&typeof it.path==="string"&&it.path&&valid(getIDs(it.path))&&(it.branch==="Still exploring"||Object.hasOwn(branches,it.branch)));
}catch{}
function notify(msg){
  clearTimeout(toastTimer);
  toast.textContent=msg;
  toast.classList.add("show");
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);
}
function toggleSave(key){
  const found=saved.some(item=>item.path===key);
  if(found)saved=saved.filter(item=>item.path!==key);
  else saved.unshift({path:key,branch:"Still exploring",...(key===pathKey(current)&&current.length===4?studentPrefs():{})});
  let local=true;
  try{localStorage.setItem(saveKey,JSON.stringify(saved))}catch{local=false}
  if(page==="saved")renderSaved();
  else document.querySelectorAll("[data-save]").forEach(el=>{
    if(el.dataset.save===key)el.outerHTML=saveButton(getIDs(key),el.classList.contains("wide"));
  });
  nav();
  notify((found?"Removed from saved paths":local?"Path saved on this device":"Saved for this session"));
}
function saveButton(ids,wide=false){
  const key=pathKey(ids),on=saved.some(item=>item.path===key);
  const name=nodes(ids).at(-1).title;
  return `<button data-save="${key}" class="save ${wide?'wide soft':''}" aria-pressed="${on}" aria-label="${on?'Remove saved path':'Save path'} for ${name}" title="${on?'Remove from saved paths':'Save path'}">${icon('bookmark',19)}${wide?(on?'Saved':'Save path'):''}</button>`
}
function nav(){
  $("#nav").innerHTML=[["explore","Explore paths","compass"],["careers","Career library","book"],["saved","Saved paths","bookmark"]].map(([to,text,ic])=>`<a href="#${to}" ${page===to?'aria-current="page"':''}>${icon(ic,19)}${text}${to==="saved"&&saved.length?'<span class="count">'+saved.length+'</span>':''}</a>`).join("");
}
$(".help").innerHTML=icon("help",18)+"How it works";
const steps=n=>`<div class="step"><span>Step ${n} of 4</span><div class="segments" aria-hidden="true">${[1,2,3,4].map(x=>'<i class="'+(x<=n?'filled':'')+'"></i>').join("")}</div></div>`;
const emblem=(n,size=26)=>`<span class="emblem tone${n.tone}">${icon(n.icon||"book",size)}</span>`;
const art=n=>`<div class="illustration"><i></i><i></i><i></i><img src="assets/${n.art}.webp" alt="" draggable="false"></div>`;
const duration=time=>time?`<span class="duration">${icon("clock",16)}${time}</span>`:"";
const teaser=(ids)=>{
  const n=nodes(ids).at(-1);
  return `<article class="choice ${n.art?'pictorial':'plain'} tone${n.tone}">
  <a class="choiceLink" href="${link(ids)}">
    ${n.art?art(n):emblem(n)}
    <div class="choiceText"><h3>${n.title}</h3>${duration(n.time)}
    <p>${n.desc}</p>${teaserNote(ids)}</div>
    <span class="pick">${ids.length===1?'Explore path':ids.length===4?'View roadmap':'Select'}</span>
  </a>${saveButton(ids)}</article>`;
};
function home(){
  main.innerHTML=`
  <section class="hero">
    <div class="heroArt"></div>
    <div class="heroText">${steps(1)}
    <h1>What’s next after <span>Class 10?</span></h1>
    <p>Explore your options and build a personalised career roadmap.</p></div>
  </section>
  <section class="start"><div class="sectionTitle"><h2>Choose your path</h2>
  <button class="quick" data-action="quiz">${icon('spark',20)}<span><span>Not sure?</span> Take a quick quiz</span></button></div>
  <div class="grid home">${Object.keys(roots).slice(0,4).map(id=>teaser([id])).join('')}</div>
  </section>
  <section class="goals">
    <h2>Have a goal in mind?</h2>
    <div class="popular">${[['state','AP EAPCET'],['iit','IIT Engineering'],['doctor','MBBS'],['developer','Software'],['ca','Chartered Accountant'],['advocate','Law'],['ux','Design']].map(([key,title])=>`<button data-popular="${key}" class="pill tone${targets[key].tone}">${icon(targets[key].icon,19)}${title}</button>`).join('')}</div>
  </section>
  <section class="more"><h2>Other ways to study</h2>
  <div class="grid two">${['integrated','open'].map(id=>teaser([id])).join('')}</div></section>`;
}
function crumbs(ids){
  return `<div class="trail"><a href="#explore">Class 10</a>${nodes(ids).map((n,i)=>`<span aria-hidden="true">/</span><a href="${link(ids.slice(0,i+1))}">${n.title}</a>`).join('')}</div>`;
}
function explore(ids){
  if(!ids.length)return home();
  if(ids.length===4)return roadmap(ids);
  const [r,f,c]=nodes(ids), n=c||f||r;
  const len=ids.length, keys=options(ids);
  const heading=len===1?r.question:len===2?({inter:"What would you like to study next?",diploma:"What comes after your diploma?",iti:"What comes after ITI?",voc:"What would you like to do next?",open:"What comes after Class 12?",integrated:"What’s your goal for B.Tech?"}[ids[0]]):c.ask;
  const summary=len===1?r.tip:len===2?f.desc+" Choose one option to explore where it can take you.":"Choose one to see your complete roadmap and download it as a PDF.";
  const helpful=len===2&&["mpc","pcmb"].includes(ids[1])?"For engineering in Andhra Pradesh, start with B.Tech and choose AP EAPCET. Other courses and colleges can have different admissions.":len===3&&ids[2]==="engineering"?"For Andhra Pradesh state seats, choose AP EAPCET. For IITs, start with JEE Main. Each route shows how to get a seat and which jobs to explore.":summary;
  const columns=keys.length===2?'two':keys.length===4?'four':'three';
  main.innerHTML=`
    <div class="trailrow">${crumbs(ids)}<a href="${link(ids.slice(0,-1))}" class="back">Back</a></div>
    <section class="intro">${steps(len+1)}<h1>${heading}</h1><p>${helpful}</p>
    <button class="detailLink" data-action="detail">${icon('bulb',18)}About ${n.title}</button></section>
    ${keys.length>8?'<div class="courseTools"><label class="search">'+icon('search')+'<input type="search" id="filterCourses" aria-label="Filter these courses" placeholder="Find a course, job or exam"></label><span id="courseCount" role="status">'+keys.length+' options</span></div>':''}
    <div class="grid ${columns} stage${len}" id="courseList">${keys.map(k=>teaser([...ids,k])).join('')}</div>
    <div class="under"><a href="#explore">Start over</a><button data-action="quiz">${icon("spark",18)}Take the interest quiz</button></div>`;
}
const sourceLinks=keys=>`<div class="resources">${keys.map(k=>`<a target="_blank" rel="noopener noreferrer" href="${sources[k][1]}">${sources[k][0]}</a>`).join('')}</div>`;
const planNote="Admission rules, course lengths and subject names can change by state, institution and year. Verify the current notice before applying.";
function itemCard(ids,caption="",extra=""){
  const list=nodes(ids), last=list.at(-1);
  return `<article class="result tone${last.tone}"><a href="${link(ids)}">
    ${last.art?'<span class="emblem"><img src="assets/'+last.art+'.webp" alt=""></span>':emblem(last,23)}
    <div><h3>${last.title}</h3><p>${caption||last.desc}</p>${extra?'<small>'+extra+'</small>':''}</div>
    <span class="textLink">${ids.length===4?'View roadmap':'Continue exploring'}</span></a>${saveButton(ids)}</article>`
}
function renderSaved(){
  main.innerHTML=`<div class="pageTitle"><h1>Saved paths</h1>
    <p>Bookmarks stay in this browser. Download a finished roadmap to keep a copy.</p></div>
  ${saved.length?`<div class="grid two">${saved.map(s=>{
    const ids=getIDs(s.path);
    return itemCard(ids,["Class 10",...nodes(ids).slice(0,-1).map(n=>n.title)].join(" / "),ids.length===4?[ids[2]==="engineering"?s.branch:"",s.job].filter(Boolean).join(" · "):"")
  }).join('')}</div>`:`<section class="empty">${emblem({icon:"bookmark",tone:0},31)}<h2>No saved paths yet</h2><p>Use the bookmark on any card to keep it here.</p><a class="solid" href="#explore">Explore paths</a></section>`}`;
}
function library(){
  main.innerHTML=`<div class="pageTitle"><h1>Career library</h1>
    <p>Search by career, entrance exam or subject to find a route from Class 10.</p></div>
    <label class="search">${icon('search',22)}<input type="search" placeholder="Try doctor, software, IIT, NEET or law" aria-label="Search careers" value="${esc(search)}"></label>
    <div class="popular filters">${[["","All paths"],...Object.entries(roots).map(([k,r])=>[k,r.title])].map(([key,name])=>`<button class="pill" aria-pressed="${key===filter}" data-filter="${key}">${name}</button>`).join('')}</div>
    <div id="matches"></div>`;
  $(".search input").oninput=e=>{search=e.target.value;libraryResults()};
  libraryResults();
}
function libraryResults(){
  const toShow=searchPaths(search,filter);
  $("#matches").innerHTML=`<p role="status" class="resultsCount">${toShow.size} ${toShow.size===1?'goal':'goals'}</p>`+
  (toShow.size?`<div class="grid three">${[...toShow.entries()].map(([k,paths])=>{
    const t=targets[k];
    return `<button class="result libraryCard tone${t.tone}" data-goal="${k}">${emblem(t,24)}<span class="resultTitle">${t.title}</span><span>${t.desc}</span><span class="textLink">${paths.length===1?'View roadmap':'Compare '+paths.length+' routes'}</span></button>`
  }).join("")}</div>`:`<div class="empty"><h2>No matching paths</h2><p>Try a broader subject or a different starting path.</p><button class="soft" data-action="clear">Clear filters</button></div>`);
  $("#matches").querySelectorAll('[data-goal]').forEach(el=>el.onclick=()=>{
    chooseRoute(el.dataset.goal,toShow.get(el.dataset.goal));
  });
}
function chooseRoute(key,paths){
  if(paths.length===1){location.hash=link(paths[0]);return}
  const software=key==="developer";
  const more=software?'<p>Also consider Computer Science through engineering or a diploma.</p><div class="answers"><a href="'+link(["inter","mpc","engineering"])+'">Intermediate / MPC / B.Tech</a><a href="'+link(["diploma","computer"])+'">Polytechnic Diploma / Computer Engineering</a></div>':'';
  show(software?"Software development":targets[key].title,`<p>Pick a route to see its steps and entry requirements.</p><div class="answers">${paths.map(ids=>`<a href="${link(ids)}">${nodes(ids).slice(0,-1).map(n=>n.title).join(" / ")}</a>`).join("")}</div>${more}`);
}
function show(title,body,caption=""){
  modal.innerHTML=`<div class="modalBody"><button class="close" aria-label="Close" data-action="close">${icon('close',23)}</button>${caption?'<div class="eyebrow">'+caption+'</div>':''}<h2 id="modal-title" tabindex="-1">${title}</h2>${body}</div>`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $("#modal-title").focus({preventScroll:true});
}
const quizQuestions=[
  ["What would you enjoy doing most?",[
    ["Solving maths puzzles or writing code","mpc computer it copa"],["Learning about health and nature","bipc pcmb"],["Planning a budget or starting a business","mec cec retail"],["Writing, creating art or debating","arts media cec"],["Making or repairing things","mechanical wire fitter civil em"],["Helping customers or organising trips","tourism retail"]]],
  ["How do you like to learn?",[
    ["Through classes, reading and exams","mpc bipc mec cec arts pcmb"],["By designing and testing projects in a lab","computer mechanical civil electronics electrical pcmb"],["With a trainer in a workshop","wire fitter copa em"],["Through real tasks alongside school subjects","tourism media it retail"]]],
  ["Which plan sounds best right now?",[
    ["Keep university and entrance exam options open","mpc bipc mec cec arts pcmb"],["Get a technical diploma, then work or study further","computer mechanical civil electronics electrical"],["Start learning a trade in one or two years","wire fitter copa em"],["Complete Class 12 while learning a job skill","tourism media it retail"],["I’m still exploring",""]]]
];
function showQuiz(){
  let q=quiz.length;
  if(q<quizQuestions.length){
    const [title,answers]=quizQuestions[q];
    show(title,`<div class="answers">${answers.map(([txt],i)=>`<button data-answer="${i}">${txt}</button>`).join("")}</div>
      ${q?'<button class="textLink" data-action="previous">Previous question</button>':''}`,"Interest quiz · "+(q+1)+" of 3");
    return;
  }
  const choices=Object.keys(roots).slice(0,4).flatMap(r=>roots[r].children.map(f=>[r,f]));
  const points=f=>quiz.reduce((n,item,i)=>n+(quizQuestions[i][1][item][1].split(" ").includes(f)?[4,2,3][i]:0),0);
  choices.sort((a,b)=>points(b[1])-points(a[1]));
  const first=choices[0],second=choices.find(x=>x[0]!==first[0]&&points(x[1])>=points(choices[1][1]))||choices[1];
  show("Two paths to explore",`<p>These options match parts of your answers. Use them as a starting point, and compare what you would study.</p>
    <div class="answers">${[first,second].map(([r,f])=>`<a href="${link([r,f])}"><small>${roots[r].title}</small><strong>${fields[f].title}</strong>${fields[f].desc}</a>`).join("")}</div>
    <button class="textLink" data-action="quiz">Retake quiz</button>`,"Your interests");
}
function render(){
  if(modal.open)modal.close();
  let [screen,...ids]=location.hash.slice(1).split("/");
  page=["explore","careers","saved"].includes(screen)?screen:"explore";
  current=page==="explore"&&valid(ids)?ids:[];
  currentPlan=null;
  nav();
  if(page==="careers")library();
  else if(page==="saved")renderSaved();
  else explore(current);
  document.title=(current.length===4?"Your roadmap · ":"")+main.querySelector("h1").textContent+" | Pathly";
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
function handleAction(action){
  switch(action){
    case "close":modal.close();break;
    case "help":show("How Pathly works",`
      <ol class="how">
      <li><strong>Choose your starting path</strong><p>Pick how you want to study after Class 10. Try the short quiz if you’re undecided.</p></li>
      <li><strong>Explore your options</strong><p>Choose a stream or trade, your next course and a goal. Use Back to try another route.</p></li>
      <li><strong>Keep your roadmap</strong><p>Bookmark choices on this device or download a printable PDF with your steps, jobs, study resources and checklist.</p></li></ol>
      <button data-action="quiz" class="solid">${icon('spark')}Take the quiz</button>`);break;
    case "sources":show("Sources & guidance",`<p>Pathly covers common Indian study routes. AP refers to Andhra Pradesh. The options are examples and do not cover every eligible course.</p><p>${planNote}</p><h3>Official websites</h3>${sourceLinks(Object.keys(sources))}`);break;
    case "detail":{
      const n=nodes(current).at(-1);
      show(n.title,`${duration(n.time)}<p>${n.desc}</p><h3>What to do</h3><p>${n.action}</p>${sourceLinks(n.refs||roots[current[0]].refs)}<button class="solid" data-action="close">Continue exploring</button>`);break;
    }
    case "quiz":quiz=[];showQuiz();break;
    case "previous":quiz.pop();showQuiz();break;
    case "clear":search="";filter="";library();break;
    case "pdf":exportPlan(false);break;
    case "print":exportPlan(true);break;
    case "options":showSeats();break;
  }
}
document.addEventListener("click",e=>{
  const el=e.target.closest("button,a");
  if(!el)return;
  const d=el.dataset;
  if(el.tagName==="A"&&el.getAttribute("href").startsWith("#")){
    if(el.hash==="#main"){e.preventDefault();main.focus();return}
    if(modal.open)modal.close();
    if(el.hash===location.hash){e.preventDefault();render()}
  }
  if(d.action)handleAction(d.action);
  if(d.popular)chooseRoute(d.popular,allPaths.filter(ids=>ids[3]===d.popular));
  if(d.save)toggleSave(d.save);
  if(d.answer!==undefined){quiz.push(Number(d.answer));showQuiz()}
  if(d.filter!==undefined){
    filter=d.filter;
    document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.filter===filter));
    libraryResults();
  }
  handleJourney(el);
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
window.addEventListener("hashchange",render);
