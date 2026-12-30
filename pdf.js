"use strict";
// Client-side vector PDF for English (preserving deterministic ASCII Type1 output)
// and browser-shaped high-DPI canvas PDF for Indian scripts (preserving clickable links).
function makePDF(p,checks=[]){
  if(typeof currentLang!=="undefined"&&currentLang!=="en"){
    return makeUnicodePDF(p,checks);
  }
  return makeEnglishPDF(p,checks);
}

function makeEnglishPDF(p,checks=[]){
  const H=842,W=595, ink="191b37", text="444b64",violet="6237dc",pale="f1edff",grey="616881";
  const objects=[null,null,null], pages=[];
  const obj=s=>objects.push(s)-1;
  obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  obj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const color=hex=>hex.match(/../g).map(channel=>(parseInt(channel,16)/255).toFixed(3)).join(" ");
  const str=s=>String(s).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-")
    .replace(/[^\x20-\x7e]|[()\\]/g,ch=>"\\"+ch.charCodeAt(0).toString(8).padStart(3,"0"));
  const round=n=>Number(n.toFixed(2));
  let ops=[],annotations=[];
  function label(s,x,y,size=11,bold=false,fill=ink){
    ops.push(`BT /${bold?'B':'R'} ${size} Tf ${color(fill)} rg 1 0 0 1 ${round(x)} ${round(H-y)} Tm (${str(s)}) Tj ET`);
  }
  function rect(x,y,w,h,fill){
    ops.push(`${color(fill)} rg ${x} ${H-y-h} ${w} ${h} re f`);
  }
  function line(x,y,x2,y2,stroke,width=1){
    ops.push(`${color(stroke)} RG ${width} w ${x} ${H-y} m ${x2} ${H-y2} l S`);
  }
  function disc(x,y,r,fill){
    y=H-y;const d=round(r*.55228);
    ops.push(`${color(fill)} rg ${x+r} ${y} m ${x+r} ${y+d} ${x+d} ${y+r} ${x} ${y+r} c ${x-d} ${y+r} ${x-r} ${y+d} ${x-r} ${y} c ${x-r} ${y-d} ${x-d} ${y-r} ${x} ${y-r} c ${x+d} ${y-r} ${x+r} ${y-d} ${x+r} ${y} c f`);
  }
  function measure(s,size){
    let width=0;
    for(const ch of s)width+=("ijl.,' !:|".includes(ch)?.285:"ft()r-/".includes(ch)?.36:"mwMW@%&".includes(ch)?.92:/[A-Z]/.test(ch)?.71:.56);
    return width*size;
  }
  function wrap(s,w,size){
    const rows=[];let row="";
    for(const word of s.split(" ")){
      const candidate=row?row+" "+word:word;
      if(row&&measure(candidate,size)>w){rows.push(row);row=word}
      else row=candidate;
    }
    if(row)rows.push(row);
    return rows;
  }
  function para(s,x,y,w,size=11,lead=15,fill=text){
    for(const row of wrap(s,w,size)){label(row,x,y,size,false,fill);y+=lead}
    return y;
  }
  function heading(num,title,subtitle){
    rect(0,0,W,6,violet);
    ops.push(`${color(violet)} rg 40 797 m 65 808 l 58 783 l 52 793 l 61 804 l 49 794 l h f`);
    label("Pathly",71,52,20,true);
    label("CAREER ROADMAP   /   CLASS 10",378,49,10,true,violet);
    rect(40,70,515,83,pale);
    label(title,56,102,Math.min(22,423/measure(title,1)),true);
    para(subtitle,56,124,480,10.5,14);
    line(40,790,555,790,"e1ddee");
    label("Pathly   /   Student guide for India",40,813,10,true,grey);
    label("Page "+num+" of "+total,497,813,10,true,grey);
  }
  function finish(){
    const body=ops.join("\n")+"\n";
    const stream=obj("<< /Length "+body.length+" >>\nstream\n"+body+"endstream");
    pages.push(obj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 ${H}] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents ${stream} 0 R /Annots [${annotations.join(' ')}] >>`));
    ops=[];annotations=[];
  }
  const margin=40,teal="087965";
  function urlRow([name,url],at,color=violet){
    const visible=url.replace(/^https:\/\//,"");
    const split=visible.length>96?Math.max(visible.lastIndexOf("/",90)+1,66):0;
    const lines=split?[visible.slice(0,split),visible.slice(split)]:[visible];
    label(name,margin,at,11,true,color);
    lines.forEach((s,i)=>label(s,margin,at+14+i*12,Math.min(9.5,490/measure(s,1)),false,grey));
    annotations.push(obj(`<< /Type /Annot /Subtype /Link /Rect [39 ${H-at-6-lines.length*12} 555 ${H-at+12}] /Border [0 0 0] /A << /S /URI /URI (${str(url)}) >> >>`)+" 0 R");
    return at+32+(lines.length-1)*12;
  }
  const total=2+p.guideKeys.length;
  heading(1,p.title,p.route);
  label("From Class 10 to your next step",40,187,15,true);
  let y=218;
  const available=p.state?470:486;
  let font=11,leading=15;
  let lengths;
  do{
    lengths=p.sections.map(s=>21+wrap(s.body,459,font).length*leading);
    if(lengths.reduce((a,b)=>a+b,0)+12*(lengths.length-1)<=available)break;
    font-=.25;leading-=.25;
  }while(font>9);
  const spacing=Math.min(39,Math.floor((available-lengths.reduce((a,b)=>a+b,0))/(p.sections.length-1)));
  p.sections.forEach((s,i)=>{
    const next=y+lengths[i]+spacing;
    if(i<p.sections.length-1)line(55,y+10,55,next-10,"d5c7fa",1.5);
    disc(55,y-3,12,i===p.sections.length-1?teal:violet);
    label(i+1,52,y+1,11,true,"ffffff");
    label(s.title,82,y,13,true);
    para(s.body,82,y+19,459,font,leading);
    y=next;
  });
  rect(40,700,515,70,"eaf8f4");
  label(p.state?"How web options work":"Your next goal",54,721,12,true,teal);
  para(p.state?preferenceExample.replaceAll("CSE",branches[p.branch][0]):p.sub+" · "+p.focus,54,739,480,10,13);
  finish();

  heading(2,"Jobs and skills",p.title+"   /   "+p.sub);
  label("Your choice   /   "+p.job,40,187,15,true);
  y=para(p.chosen.fit,40,208,506,11,15)+4;
  label("Skills to build",40,y,11,true,violet);
  y=para(p.chosen.skills,40,y+16,508,10.5,14)+3;
  label("Try this first",40,y,11,true,violet);
  y=para(p.chosen.project,40,y+16,508,10.5,14)+7;
  line(40,y,555,y,"e4e0ef");
  y+=24;
  label("Compare your options",40,y,14,true);y+=20;
  label("Our top pick is a direct starting goal. Check further training, licences and recruitment rules.",40,y,10,false,grey);y+=26;
  for(const [i,role] of p.roles.entries()){
    const title=role.name+(i===0?"  ·  TOP PICK":"");
    label(title,40,y,10.5,true,i===0?teal:ink);
    const t=role.fit.split(". ")[0].replace(/\.$/,"")+".";
    y=para(t,40,y+13,508,9.5,12)+(p.roles.length>6?6:11);
  }
  const rowY=Math.min(648,Math.max(y+5,615));
  label("From training to work",40,rowY,11,true,violet);
  if(p.branch==="Computer Science"){
    label("Free course · cs50.harvard.edu/x/",383,rowY,10,true,violet);
    annotations.push(obj(`<< /Type /Annot /Subtype /Link /Rect [382 ${H-rowY-4} 555 ${H-rowY+12}] /Border [0 0 0] /A << /S /URI /URI (https://cs50.harvard.edu/x/) >> >>`)+" 0 R");
  }
  para(p.toWork,40,rowY+17,513,10,13);
  rect(40,710,515,63,"fff5e5");
  label("Another option",54,730,11.5,true,"8f460e");
  para(p.backup,54,747,480,10,13);
  finish();

  p.guideKeys.forEach((k,index)=>{
    const x=guides[k],last=index===p.guideKeys.length-1;
    heading(3+index,x.name,"Study resources   /   "+p.title);
    label("Best place to start   /   Free",40,185,14,true,teal);
    y=urlRow(x.free,205,teal);
    y=para(x.how,40,y,508,10.5,14)+10;
    label("Free lessons on YouTube",40,y,13,true);y+=19;
    for(const video of x.watch)y=urlRow(video,y);
    if(x.paid){
      label("Optional paid practice",40,y+3,13,true);y=urlRow(x.paid,y+22);
      y=para(x.why,40,y,508,10.5,14)+7;
    }else{
      y=para("No paid entrance coaching is suggested for this step.",40,y+5,508,10.5,14)+10;
    }
    if(!last){
      label("Official starting point",40,y+12,13,true);
      urlRow(sources[x.official],y+33);
      rect(40,647,515,115,pale);
      label("Plan your practice",55,674,13,true,violet);
      para("Check the current notice first. Write down your next deadline and the topics you want to revise. Open the next page for the second stage and your checklist.",55,695,475,11,15);
      line(55,741,535,741,"cabaff");
    }else{
      label("Official websites",40,y+4,13,true);y+=23;
      for(const key of p.refs)if(sources[key][1]!==x.free[1])y=urlRow(sources[key],y);
      y+=4;
      label("My checklist",40,y,13,true);y+=20;
      for(const [i,item] of p.actions.entries()){
        rect(41,y-9,11,11,violet);
        if(!checks[i])rect(42.25,y-7.75,8.5,8.5,"ffffff");
        else{line(43,y-4,46,y-1,"ffffff",1.4);line(46,y-1,50,y-7,"ffffff",1.4)}
        y=para(item,62,y,484,10,13)+7;
      }
      para(notice,40,754,507,9.5,13,grey);
    }
    finish();
  });
  objects[1]="<< /Type /Catalog /Pages 2 0 R >>";
  objects[2]="<< /Type /Pages /Kids ["+pages.map(i=>i+" 0 R").join(" ")+"] /Count "+pages.length+" >>";
  let out="%PDF-1.4\n",xref="0000000000 65535 f \n";
  for(let i=1;i<objects.length;i++){
    xref+=String(out.length).padStart(10,"0")+" 00000 n \n";
    out+=i+" 0 obj\n"+objects[i]+"\nendobj\n";
  }
  const offset=out.length;
  out+="xref\n0 "+objects.length+"\n"+xref+"trailer\n<< /Size "+objects.length+" /Root 1 0 R >>\nstartxref\n"+offset+"\n%%EOF\n";
  return out;
}

function makeUnicodePDF(p,checks=[]){
  const W=595,H=842,SCALE=2.5,PW=Math.round(W*SCALE),PH=Math.round(H*SCALE);
  const ink="#191b37",text="#444b64",violet="#6237dc",pale="#f1edff",grey="#616881",teal="#087965";
  const fontFamily=getLangMeta().canvasFont;
  const encoder=new TextEncoder();
  const rawObjects=[null,null,null],pages=[];
  const obj=bytes=>{
    const arr=typeof bytes==="string"?encoder.encode(bytes):bytes;
    rawObjects.push(arr);
    return rawObjects.length-1;
  };
  obj("<< /Type /Catalog /Pages 2 0 R >>"); // placeholder replaced at end
  rawObjects.pop(); // reset to keep exact indices: 1=Catalog, 2=Pages
  rawObjects[1]=encoder.encode("<< /Type /Catalog /Pages 2 0 R >>");
  rawObjects[2]=encoder.encode("<< /Type /Pages /Kids [] /Count 0 >>");

  const uriStr=s=>String(s).replace(/[^\x20-\x7e]|[()\\]/g,ch=>"\\"+ch.charCodeAt(0).toString(8).padStart(3,"0"));
  const canvas=document.createElement("canvas");
  canvas.width=PW;
  canvas.height=PH;
  const ctx=canvas.getContext("2d");

  let annotations=[];
  function beginPage(){
    ctx.setTransform(1,0,0,1,0,0);
    ctx.fillStyle="#ffffff";
    ctx.fillRect(0,0,PW,PH);
    ctx.scale(SCALE,SCALE);
    ctx.textBaseline="alphabetic";
    ctx.textAlign="left";
    annotations=[];
  }
  function setFont(size,bold){
    ctx.font=`${bold?"700":"400"} ${size}px ${fontFamily}`;
  }
  function measure(s,size,bold=false){
    setFont(size,bold);
    return ctx.measureText(String(s)).width;
  }
  function label(s,x,y,size=11,bold=false,fill=ink,align="left"){
    setFont(size,bold);
    ctx.fillStyle=fill;
    ctx.textAlign=align;
    ctx.fillText(String(s),x,y);
    ctx.textAlign="left";
  }
  function rect(x,y,w,h,fill){
    ctx.fillStyle=fill;
    ctx.fillRect(x,y,w,h);
  }
  function line(x,y,x2,y2,stroke,width=1){
    ctx.strokeStyle=stroke;
    ctx.lineWidth=width;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }
  function disc(x,y,r,fill){
    ctx.fillStyle=fill;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  function wrap(s,w,size,bold=false){
    setFont(size,bold);
    const rows=[];
    for(const paraLine of String(s).split("\n")){
      let row="";
      for(const word of paraLine.split(" ")){
        const candidate=row?row+" "+word:word;
        if(row&&ctx.measureText(candidate).width>w){
          rows.push(row);
          row=word;
        }else if(!row&&ctx.measureText(word).width>w){
          let part="";
          for(const ch of word){
            if(part&&ctx.measureText(part+ch).width>w){rows.push(part);part=ch}
            else part+=ch;
          }
          row=part;
        }else{
          row=candidate;
        }
      }
      if(row)rows.push(row);
    }
    return rows.length?rows:[""];
  }
  function para(s,x,y,w,size=11,lead=15,fill=text,bold=false){
    for(const row of wrap(s,w,size,bold)){
      label(row,x,y,size,bold,fill);
      y+=lead;
    }
    return y;
  }
  const total=2+p.guideKeys.length;
  function heading(num,title,subtitle){
    rect(0,0,W,6,violet);
    ctx.fillStyle=violet;
    ctx.beginPath();
    ctx.moveTo(40,45);ctx.lineTo(65,34);ctx.lineTo(58,59);ctx.lineTo(52,49);ctx.lineTo(61,38);ctx.lineTo(49,48);
    ctx.closePath();ctx.fill();
    label("Pathly",71,52,20,true,ink);
    const badge=tPdf("headerBadge");
    const badgeSize=Math.min(9.5,240/Math.max(1,measure(badge,1,true)));
    label(badge,555,49,badgeSize,true,violet,"right");
    rect(40,70,515,86,pale);
    const titleSize=Math.min(20,483/Math.max(1,measure(title,1,true)));
    label(title,56,102,titleSize,true,ink);
    const subRows=wrap(subtitle,483,10);
    let sy=123;
    for(const r of subRows.slice(0,2)){label(r,56,sy,10,false,text);sy+=13.5}
    line(40,790,555,790,"#e1ddee");
    label(tPdf("footerLeft"),40,813,10,true,grey);
    label(tPdf("pageOf",{num,total}),555,813,10,true,grey,"right");
  }
  function finish(){
    const dataUrl=canvas.toDataURL("image/jpeg",0.92);
    const bin=atob(dataUrl.split(",")[1]);
    const jpg=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)jpg[i]=bin.charCodeAt(i);
    const head=encoder.encode(`<< /Type /XObject /Subtype /Image /Width ${PW} /Height ${PH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
    const tail=encoder.encode("\nendstream");
    const imgData=new Uint8Array(head.length+jpg.length+tail.length);
    imgData.set(head,0);imgData.set(jpg,head.length);imgData.set(tail,head.length+jpg.length);
    const imgObj=obj(imgData);
    const body=`q ${W} 0 0 ${H} 0 0 cm /Im1 Do Q\n`;
    const streamObj=obj(`<< /Length ${body.length} >>\nstream\n${body}endstream`);
    pages.push(obj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im1 ${imgObj} 0 R >> >> /Contents ${streamObj} 0 R /Annots [${annotations.join(" ")}] >>`));
    annotations=[];
  }
  const margin=40;
  function urlRow([name,url],at,color=violet,compact=false){
    const visible=url.replace(/^https:\/\//,"");
    const split=visible.length>92?Math.max(visible.lastIndexOf("/",88)+1,64):0;
    const lines=split?[visible.slice(0,split),visible.slice(split)]:[visible];
    const nameSize=compact?10:11;
    const urlSize=compact?8.8:9.5;
    const nameRows=wrap(name,512,nameSize,true);
    let cy=at;
    for(const nr of nameRows){label(nr,margin,cy,nameSize,true,color);cy+=compact?12.5:13.5}
    lines.forEach((s,i)=>{
      const sz=Math.min(urlSize,490/Math.max(1,measure(s,1)));
      label(s,margin,cy+i*11.5,sz,false,grey);
    });
    const endY=cy+lines.length*11.5;
    annotations.push(obj(`<< /Type /Annot /Subtype /Link /Rect [39 ${H-endY-2} 555 ${H-at+12}] /Border [0 0 0] /A << /S /URI /URI (${uriStr(url)}) >> >>`)+" 0 R");
    return endY+(compact?5:8);
  }

  // Page 1: Steps
  beginPage();
  heading(1,p.title,p.route);
  label(tPdf("fromClass10"),40,187,14.5,true);
  let y=218;
  const available=p.state?466:476;
  let font=10.5,leading=14.5;
  let lengths;
  do{
    lengths=p.sections.map(s=>{
      const th=wrap(s.title,459,font+1.5,true).length*(font+4.5);
      const bh=wrap(s.body,459,font).length*leading;
      return th+bh+4;
    });
    if(lengths.reduce((a,b)=>a+b,0)+10*(lengths.length-1)<=available)break;
    font-=.35;leading-=.4;
  }while(font>8);
  const totalStepH=lengths.reduce((a,b)=>a+b,0);
  const spacing=Math.max(8,Math.min(34,Math.floor((available-totalStepH)/Math.max(1,p.sections.length-1))));
  p.sections.forEach((s,i)=>{
    const next=y+lengths[i]+spacing;
    if(i<p.sections.length-1)line(55,y+10,55,next-10,"#d5c7fa",1.5);
    disc(55,y-3,12,i===p.sections.length-1?teal:violet);
    label(i+1,55,y+1,11,true,"#ffffff","center");
    let sy=para(s.title,82,y,459,font+1.5,font+4.5,ink,true);
    para(s.body,82,sy+2,459,font,leading,text);
    y=next;
  });
  const box1Y=696;
  rect(40,box1Y,515,78,"#eaf8f4");
  label(tPdf(p.state?"howWebOptionsWork":"yourNextGoal"),54,box1Y+21,12,true,teal);
  const box1Text=p.state?getPreferenceExample(tBranchCode(p.branch)):p.sub+" · "+p.focus;
  let b1Font=10,b1Lead=13.5;
  while(wrap(box1Text,485,b1Font).length*b1Lead>48&&b1Font>8){b1Font-=.5;b1Lead-=.6}
  para(box1Text,54,box1Y+39,485,b1Font,b1Lead,text);
  finish();

  // Page 2: Jobs and skills
  beginPage();
  heading(2,tPdf("jobsAndSkills"),p.title+"   /   "+p.sub);
  let p2Scale=1.0;
  function layoutPage2(sc){
    let cy=186;
    cy+=20; // Your choice heading
    cy+=wrap(p.chosen.fit,508,10.5*sc).length*(14*sc)+4*sc;
    cy+=15*sc+wrap(p.chosen.skills,508,10*sc).length*(13.5*sc)+3*sc;
    cy+=15*sc+wrap(p.chosen.project,508,10*sc).length*(13.5*sc)+6*sc;
    cy+=20*sc; // line + Compare heading
    cy+=16*sc+wrap(tPdf("compareSubtitle"),508,9.5*sc).length*(12.5*sc)+10*sc;
    for(const role of p.roles){
      const title=role.name+(role===p.roles[0]?tPdf("topPickTag"):"");
      cy+=wrap(title,508,10*sc,true).length*(13*sc);
      const t=role.fit.split(/[.।]\s/)[0].replace(/[.।]$/,"")+".";
      cy+=wrap(t,508,9.2*sc).length*(11.8*sc)+(p.roles.length>6?5:8)*sc;
    }
    const rowY=Math.max(cy+6,580);
    const toWorkH=16+wrap(p.toWork,512,9.8*sc).length*(13*sc);
    return {endY:rowY+toWorkH,rowY};
  }
  while(layoutPage2(p2Scale).endY>702&&p2Scale>0.76)p2Scale-=0.04;
  y=186;
  const choiceHeading=tPdf("yourChoice",{job:tJobName(p.job)});
  label(choiceHeading,40,y,Math.min(14.5,510/Math.max(1,measure(choiceHeading,1,true))),true,ink);
  y=para(p.chosen.fit,40,y+20,508,10.5*p2Scale,14*p2Scale,text)+4*p2Scale;
  label(tPdf("skillsToBuild"),40,y,10.5*p2Scale,true,violet);
  y=para(p.chosen.skills,40,y+15*p2Scale,508,10*p2Scale,13.5*p2Scale,text)+3*p2Scale;
  label(tPdf("tryThisFirst"),40,y,10.5*p2Scale,true,violet);
  y=para(p.chosen.project,40,y+15*p2Scale,508,10*p2Scale,13.5*p2Scale,text)+6*p2Scale;
  line(40,y,555,y,"#e4e0ef");
  y+=20*p2Scale;
  label(tPdf("compareYourOptions"),40,y,13.5*p2Scale,true,ink);y+=16*p2Scale;
  y=para(tPdf("compareSubtitle"),40,y,508,9.5*p2Scale,12.5*p2Scale,grey)+10*p2Scale;
  for(const [i,role] of p.roles.entries()){
    const title=role.name+(i===0?tPdf("topPickTag"):"");
    y=para(title,40,y,508,10*p2Scale,13*p2Scale,i===0?teal:ink,true);
    const shortFit=role.fit.split(/[.।]\s/)[0].replace(/[.।]$/,"")+".";
    y=para(shortFit,40,y,508,9.2*p2Scale,11.8*p2Scale,text)+(p.roles.length>6?5:8)*p2Scale;
  }
  const rowY=Math.max(y+6,585);
  label(tPdf("fromTrainingToWork"),40,rowY,10.5,true,violet);
  if(p.branch==="Computer Science"){
    const cs50=tPdf("freeCs50");
    const csW=measure(cs50,9.5,true);
    label(cs50,555,rowY,9.5,true,violet,"right");
    annotations.push(obj(`<< /Type /Annot /Subtype /Link /Rect [${Math.round(555-csW-4)} ${H-rowY-4} 555 ${H-rowY+12}] /Border [0 0 0] /A << /S /URI /URI (https://cs50.harvard.edu/x/) >> >>`)+" 0 R");
  }
  para(p.toWork,40,rowY+16,512,9.8*p2Scale,13*p2Scale,text);
  rect(40,710,515,67,"#fff5e5");
  label(tPdf("anotherOption"),54,729,11.5,true,"#8f460e");
  let b2Font=9.8,b2Lead=12.8;
  while(wrap(p.backup,485,b2Font).length*b2Lead>40&&b2Font>8){b2Font-=.4;b2Lead-=.5}
  para(p.backup,54,745,485,b2Font,b2Lead,text);
  finish();

  // Pages 3+: Study resources & checklist
  p.guideKeys.forEach((k,index)=>{
    beginPage();
    const x=tGuide(k),last=index===p.guideKeys.length-1;
    heading(3+index,x.name,tPdf("studyResourcesSub",{title:p.title}));
    const compact=last&&p.refs.length>4;
    const fSize=compact?9.6:10.3, fLead=compact?13:14;
    label(tPdf("bestPlaceFree"),40,185,13.5,true,teal);
    y=urlRow(x.free,204,teal,compact);
    y=para(x.how,40,y,508,fSize,fLead,text)+(compact?7:10);
    label(tPdf("freeLessonsYt"),40,y,12.5,true,ink);y+=compact?16:19;
    for(const video of x.watch)y=urlRow(video,y,violet,compact);
    if(x.paid){
      label(tPdf("optionalPaidPractice"),40,y+2,12.5,true,ink);
      y=urlRow(x.paid,y+(compact?18:21),violet,compact);
      y=para(x.why,40,y,508,fSize,fLead,text)+(compact?5:7);
    }else{
      y=para(tPdf("noPaidCoaching"),40,y+4,508,fSize,fLead,text)+(compact?7:10);
    }
    if(!last){
      label(tPdf("officialStartingPoint"),40,y+10,12.5,true,ink);
      urlRow(tSource(x.official),y+30);
      rect(40,647,515,120,pale);
      label(tPdf("planYourPractice"),55,672,13,true,violet);
      para(tPdf("planYourPracticeBody"),55,693,480,10.5,14.5,text);
      line(55,747,535,747,"#cabaff");
    }else{
      label(tPdf("officialWebsites"),40,y+3,12.5,true,ink);y+=compact?18:22;
      for(const key of p.refs){
        const src=tSource(key);
        if(src[1]!==x.free[1])y=urlRow(src,y,violet,true);
      }
      y+=4;
      label(tPdf("myChecklist"),40,y,12.5,true,ink);y+=18;
      let cFont=9.8,cLead=12.8,cGap=5;
      const availCheck=742-y;
      const calcH=(cf,cl,cg)=>p.actions.reduce((sum,it)=>sum+wrap(it,484,cf).length*cl+cg,0);
      while(calcH(cFont,cLead,cGap)>availCheck&&cFont>8){cFont-=.4;cLead-=.5;cGap=Math.max(3,cGap-1)}
      for(const [i,item] of p.actions.entries()){
        rect(41,y-9,11,11,violet);
        if(!checks[i])rect(42.25,y-7.75,8.5,8.5,"#ffffff");
        else{
          line(43,y-4,46,y-1,"#ffffff",1.4);
          line(46,y-1,50,y-7,"#ffffff",1.4);
        }
        y=para(item,62,y,484,cFont,cLead,text)+cGap;
      }
      para(getNotice(),40,756,508,8.8,11.5,grey);
    }
    finish();
  });

  rawObjects[2]=encoder.encode("<< /Type /Pages /Kids ["+pages.map(i=>i+" 0 R").join(" ")+"] /Count "+pages.length+" >>");
  const chunks=[encoder.encode("%PDF-1.4\n")];
  let byteLen=chunks[0].length;
  const offsets=["0000000000 65535 f \n"];
  for(let i=1;i<rawObjects.length;i++){
    offsets.push(String(byteLen).padStart(10,"0")+" 00000 n \n");
    const prefix=encoder.encode(i+" 0 obj\n");
    const suffix=encoder.encode("\nendobj\n");
    chunks.push(prefix,rawObjects[i],suffix);
    byteLen+=prefix.length+rawObjects[i].length+suffix.length;
  }
  const xrefOffset=byteLen;
  const trailer=encoder.encode("xref\n0 "+rawObjects.length+"\n"+offsets.join("")+"trailer\n<< /Size "+rawObjects.length+" /Root 1 0 R >>\nstartxref\n"+xrefOffset+"\n%%EOF\n");
  chunks.push(trailer);
  byteLen+=trailer.length;
  const out=new Uint8Array(byteLen);
  let pos=0;
  for(const c of chunks){out.set(c,pos);pos+=c.length}
  return out;
}
