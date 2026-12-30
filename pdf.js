"use strict";
// Client-side vector PDF. All strings, including non-ASCII punctuation, are encoded
// as ASCII bytes so object offsets are deterministic across browser locales.
function makePDF(p,checks=[]){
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
