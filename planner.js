"use strict";
const collegeCourses=["computing","bio","science","business","economics","humanities","digital","lifemajors","finance","mediaarts","social"];
const methodNames={direct:"Direct application",degree:"College merit / OAMDC",cuet:"CUET UG",aplaw:"AP LAWCET",clat:"CLAT UG",state:"AP EAPCET · MPC",agri:"AP EAPCET · BiPC",jee:"JEE Main",neet:"NEET UG",health:"Check university notice"};
function methodsFor([root,f,c,g]){
  if(c==="engineering")return {state:["state"],nit:["jee"],iit:["advanced"],vit:["vit"],bits:["bits"],private:["direct","jee"]}[g];
  if(c==="medicine")return ["neet"];
  if(c==="law")return ["aplaw","clat"];
  if(c==="nurse")return ["neet","health"];
  if(c==="allied")return ["health"];
  if(c==="architecture")return ["nata"];
  if(c==="pharma"||c==="pharmd")return f==="pcmb"?["agri","state"]:f==="mpc"?["state"]:["agri"];
  if(c==="animal")return g==="bvsc"?["agri","neet"]:["state"];
  if(c==="agriculture")return ["agri"];
  if(c==="accounting"&&g==="ca")return ["ca"];
  if(c==="design")return ["nid"];
  if(c==="hotel")return ["nchm"];
  if(c==="education")return ["ncet"];
  if(c==="defence")return ["nda"];
  if(root==="diploma")return [c.endsWith("degree")?"ecet":"poly"];
  if(root==="iti")return ["iti"];
  if(root==="integrated")return [c.endsWith("study")?"gate":"rgukt"];
  if(collegeCourses.includes(c)||g==="bcom")return ["degree","cuet"];
  return ["work"];
}
function stageOptions([r,f,c,g]){
  if(c!=="engineering")return [];
  if(g==="bits")return ["Computer Science","Electronics","Mechanical","Civil","Chemical","Instrumentation"];
  return Object.keys(branches);
}
const notice="Check this year’s official prospectus for subjects, marks, age, fees, dates and reservation rules. Admission and jobs depend on eligibility and selection.";
const preferenceExample="Example: You list CSE at College A first and CSE at College B second. If A is unavailable at your turn, B may be considered. You could also get no seat in that round.";
function assemble(ids,preferences={}){
  const [r,f,c,g]=nodes(ids),[root,field,course,goal]=ids;
  const methods=methodsFor(ids),method=methods.includes(preferences.method)?preferences.method:methods[0];
  const eng=course==="engineering",state=goal==="state";
  const branchList=stageOptions(ids);
  const branch=eng?(branchList.includes(preferences.branch)?preferences.branch:branchList[0]):null;
  const jobs=(eng?branches[branch][2]:careerSets[goal]).split(", ");
  const job=jobs.includes(preferences.job)?preferences.job:jobs[0];
  const isGeneral=collegeCourses.includes(course)||goal==="bcom";
  const isTrade=root==="iti"||root==="diploma";
  const fullDegree=["accounting","medicine","allied","agriculture","animal","digital","lifemajors","social","mediaarts","education","finance"].includes(course);
  const degree=eng?(goal==="bits"?"B.E.":"B.Tech"):fullDegree?g.title:c.title;
  const time=fullDegree&&g.time?g.time:c.time;
  const title=eng?(goal==="state"?"B.Tech through AP EAPCET":goal==="iit"?"B.Tech at an IIT":goal==="nit"?"B.Tech at an NIT or IIIT":goal==="vit"?"B.Tech through VITEEE":goal==="bits"?"B.E. through BITSAT":"University engineering"):fullDegree?g.title:root==="integrated"?"Integrated B.Tech":isTrade?f.title:c.title;
  const sub=eng?branch+" · "+job:fullDegree?job:g.title+" · "+job;
  const sections=[], step=(title,body)=>sections.push({title,body});
  const start=f.title.split(" · ")[0],period=r.time;
  let guideKeys=[method], backup=g.backup;
  const refs=new Set(),ref=(...arr)=>arr.forEach(k=>refs.add(k));
  const currentGuide=guides[method];
  if(!currentGuide)throw Error("Guide missing for "+ids);
  const check="Check the admission notice for required subjects, minimum marks and dates. Keep your marksheets and required certificates ready.";
  let focus=c.desc,firstTask="Compare three colleges. Check recognition, fees, labs, travel and scholarships with a teacher or parent.";
  if(root==="diploma"){
    guideKeys=["poly",method==="ecet"?"ecet":"work"];ref("poly","apcoun");
    step("After Class 10 · AP POLYCET","For Andhra Pradesh polytechnic seats, check eligibility and apply for POLYCET. Revise Class 10 maths, physics and chemistry.");
    step("Get your rank and register","Download your result. Register for diploma counselling, follow fee instructions and verify certificates.");
    step("Choose college and branch","List "+f.title+" at colleges you would join, in preference order. Your rank, category and vacancies affect allotment.");
    step("Confirm your seat","If allotted, download the order, follow the reporting instructions and join the college by its deadline.");
    step("Complete the diploma · 3 years",f.action);
    if(method==="ecet"){
      step("Write AP ECET","Check which B.Tech branches accept your diploma. Apply for the correct ECET paper and take the test.");
      step("Enter B.Tech in year 2","Use your rank for separate lateral-entry counselling. Verify records, list eligible branches and report if allotted. Usually three years remain.");
      backup="You could also apply for diploma apprenticeships through NATS or eligible technician roles.";
    }else{
      step(course.endsWith("training")?"Apply for an apprenticeship":"Apply for trainee roles",c.action);
    }
    focus=g.action;
  }else if(root==="iti"){
    guideKeys=["iti","work"];ref("dgt","dgts");
    step("After Class 10 · Find an ITI","Check the minimum age and required subjects for "+f.title+". Compare affiliated Industrial Training Institutes near you.");
    step("Apply through your state","Follow the ITI admission notice. Check whether selection is based on school marks or a test. AP EAPCET is not the ITI route.");
    step("Check the selection list","Submit institute and trade choices as instructed. If allotted, verify your certificates and report before the last date.");
    step("Learn your trade · "+f.time,f.action);
    step(c.title,c.action);
    step("Start supervised work",g.desc+" Confirm the role’s age, safety and licensing rules.");
    focus=g.action;
  }else if(root==="integrated"){
    guideKeys=["rgukt",method==="gate"?"gate":"work"];ref("rgukt");
    step("Apply to RGUKT AP after Class 10","Use the current six-year programme notice. Check SSC merit rules, eligibility and the residential costs. This is separate from IIT admission.");
    step("Confirm your campus","Check the selection list. If called, complete verification and follow the joining instructions on your offer.");
    step("Pre-university · 2 years","Complete the foundation in maths, science and communication. Follow the university’s academic progression rules.");
    step("Choose an engineering branch","Aim for "+f.title+". Actual allocation depends on university rules, performance and vacancies.");
    step("B.Tech · 4 years",g.action);
    step(c.title,method==="gate"?"If required, check your target M.Tech programme, choose the right GATE paper and apply. Use the result in separate college applications or counselling.":c.action);
    focus=g.desc;
  }else{
    if(root==="open")step("After Class 10 · NIOS","Plan "+f.title+" with required languages and practicals. Check NIOS certification rules, including the two-year gap, and target college eligibility.");
    else if(root==="voc")step("Classes 11–12 · "+f.title,"Take a recognised senior secondary course with this skill. "+f.action);
    else step("After Class 10 · "+start+" for 2 years",f.desc+(["bipc","pcmb"].includes(field)?" Include English and the required practicals.":" Complete Class 11 and 12 at a recognised school or junior college."));
    if(state){
      step("Apply and take AP EAPCET","For participating Andhra Pradesh colleges, register for the Engineering paper during Class 12. Download your hall ticket and take the maths, physics and chemistry test.");
      step("Get your result and rank","Save your rank card. Your rank helps decide your turn in counselling. A rank alone does not give you a college seat.");
      step("Register for counselling","Apply separately for AP engineering counselling. Follow the processing fee instructions and get your certificates verified.");
      step("Enter web options","A web option is a college plus a branch. List your favourite first, then backups you would accept. Save your choices before the deadline.");
      step("Check your allotment","Rank, eligibility, reservation rules, choices and available seats decide the offer. If you get no seat, check later rounds and backup applications.");
      step("Confirm and join · B.Tech, 4 years","If allotted, download the seat order. Follow fee instructions, complete online self-reporting and report to the college on time.");
      backup="Consider JEE Main or separate university applications alongside AP EAPCET. Their deadlines may come before your result.";
    }else if(eng&&["iit","nit"].includes(goal)){
      const advanced=goal==="iit";
      guideKeys=advanced?["jee","advanced"]:["jee"];
      step("Apply for JEE Main Paper 1","Register with NTA during the application window. Prepare maths, physics and chemistry and take the B.E. / B.Tech paper.");
      if(advanced){
        step("Check JEE Advanced eligibility","For the usual Indian applicant route, meet the Main shortlisting rule and check Class 12 year, age, attempts and other conditions.");
        step("Take JEE Advanced","Register separately and appear for both compulsory papers. Check your result and qualifying rank.");
      }else step("Download your JEE Main rank","Use your Paper 1 result for participating NITs, IIITs and other institutes. JEE Advanced is not required for this route.");
      step("Register with JoSAA","Check the Class 12 performance and programme rules. List eligible institute and branch pairs in the order you want them.");
      step("Check allotment and respond","Rank, choices, seat category and vacancies determine the offer. Follow the round’s acceptance, fee and document instructions.");
      step("Report and start B.Tech","Meet the institute’s reporting deadline. Complete the four-year degree with projects and internships.");
    }else if(eng&&goal==="vit"){
      step("Apply for VITEEE","Check subject eligibility, register with VIT and complete slot booking and hall ticket steps as instructed.");
      step("Take the test and check your rank","Use the VIT results portal to find your counselling phase. Read the fee category rules with a parent or teacher.");
      step("Rank your preferences","List campuses, eligible branches and fee categories you can afford. Availability depends on rank and choices.");
      step("Confirm an offer","Follow your provisional allotment letter, fee deadlines, document checks and campus reporting instructions.");
      step("Complete B.Tech · 4 years","Try a foundation project, choose electives and apply for internships in your branch.");
    }else if(eng&&goal==="bits"){
      step("Register for BITSAT","Check PCM, English, marks and Class 12 year rules. Prepare maths, physics, chemistry, English and logical reasoning.");
      step("Take BITSAT and check your score","Read the admission calendar. A test score alone does not complete the BITS application.");
      step("Submit marks and preferences","Complete the admission form with your board marks and permitted campus and programme choices in preference order.");
      step("Check each allotment round","Review each iteration for offers or wait-list status. Respond by the payment and reporting deadlines in your offer.");
      step("Complete the B.E. · 4 years","Check the exact branch title at your campus. Build projects and seek supervised industry experience.");
    }else if(eng){
      step("Find the accepted route",method==="jee"?"Confirm the university accepts JEE Main Paper 1. Apply, take the test and download your scorecard.":"Check whether the college uses Class 12 marks or its own entrance test. For VITEEE or BITSAT, return to the previous screen for a detailed plan.");
      step("Apply to the university","Submit your records and any required score directly. If it runs its own test, use its syllabus and complete that test first.");
      step("Check the merit list","Follow the university’s branch preference and allotment process. Confirm recognition, total fees and refund rules.");
      step("Accept and join","If offered a place, submit your documents and follow the fee and reporting deadlines.");
      step("Complete B.Tech · 4 years","Learn branch fundamentals, build two projects and apply for internships.");
    }else if(course==="medicine"){
      const ayush=["bams","bhms"].includes(goal);
      step("Apply for NEET UG","Check age, subjects and qualifying marks in the current NTA bulletin. Register, download the admit card and take the test.");
      step("Download your scorecard","Check your rank and qualification status. Qualifying lets you compete for seats. It does not guarantee admission.");
      step("Register for counselling",ayush?"Check AACCC for participating AYUSH seats and your state AYUSH authority for state seats. Register separately where eligible.":"Check MCC for eligible All India or participating seats. For AP state seats, follow Dr NTR University notices. Register separately where eligible.");
      step("Choose colleges and check allotment","Enter college and course choices in preference order. Check the allotment result, verify documents and report on time if selected.");
      step(g.title+" · "+time,goal==="doctor"?"Complete medical studies and the compulsory rotating internship. Meet registration and licensing rules before independent practice.":goal==="dentist"?"Complete dental studies and the compulsory internship. Meet registration requirements before practice.":g.action);
      ref("ntr");
    }else if(course==="nurse"||course==="allied"){
      step("Check the current AP prospectus",course==="nurse"?"For AP B.Sc Nursing, the 2026–27 main route required NEET UG appearance. Check this year’s test and quota rules. Special-round exceptions may change.":"Open the prospectus for "+g.title+". Check PCB and English, age, and whether selection uses Class 12 marks or an entrance score.");
      step(method==="neet"?"Take NEET UG":"Meet the selection rules",method==="neet"?"Apply to NTA, sit the exam and save the scorecard. An exam application does not register you for nursing admission.":"If a test is required, apply separately. If admission uses school marks, keep the required marksheets ready. Verify eligibility before paying.");
      step("Apply for the course","Register with the relevant health university or college. Upload certificates and check the provisional merit list for corrections.");
      step("Enter preferences and join","Choose eligible colleges, check allotment and report with originals as directed. Compare clinical training and recognition.");
      step(course==="nurse"?"B.Sc Nursing · 4 years":"Finish clinical training",course==="nurse"?"Complete supervised placements and apply for the required nursing registration before practice.":"Complete the degree and prescribed internship. Check the professional registration and scope of practice for your chosen role.");
      ref("ntr");
    }else if(["pharma","pharmd","agriculture","animal"].includes(course)){
      const vet=goal==="bvsc", ph=["pharma","pharmd"].includes(course);
      if(vet&&method==="neet")ref("vci");
      step("Confirm your subject group",vet?"AP state veterinary seats and All India quota seats use different admission processes. Verify the university or quota notice for your year.":"Check the course’s current Class 12 requirements and paper group. Do not assume every course accepts both MPC and BiPC.");
      step("Take "+currentGuide.name,method==="neet"?"For eligible All India veterinary quota seats, apply for NEET UG and download your scorecard.":method==="state"?"Apply for the engineering stream for eligible MPC seats. Prepare maths, physics and chemistry.":"For the eligible AP BiPC route, take the paper covering botany, zoology, physics and chemistry.");
      step("Get the rank and apply separately",vet?(method==="neet"?"Follow Veterinary Council of India quota notices for registration. Veterinary counselling is separate from MCC medical counselling.":"Follow SVVU state quota notices. Register with your AP EAPCET result and required certificates."):ph?"Follow the pharmacy counselling notice for your stream. Register with your rank, verify certificates and check the approved college list.":"Apply to the relevant university using the accepted score. Check its own application window, merit list and counselling schedule.");
      step("Choose and confirm a seat","Follow the relevant web or in-person counselling process. Check allotment, confirm your seat and report by the stated deadline.");
      step(degree+(time?" · "+time:""),vet?g.action:ph?"Choose a PCI-approved programme. Finish the required practical work or internship and meet State Pharmacy Council rules for pharmacist practice.":"Complete field or industry training and record your project work for internships.");
      ref("apcoun");
    }else if(course==="law"){
      const local=method==="aplaw";
      step("Apply for "+(local?"AP LAWCET":"CLAT UG"),local?"Choose the five-year law paper after Class 12. The three-year LLB route requires a previous degree.":"Check participating National Law Universities and Class 12 criteria. Register for the undergraduate exam.");
      step("Take the test and get your rank",local?"Practise mental ability, current affairs and legal aptitude. Download the rank card after results.":"Practise reading, current affairs, legal and logical reasoning and quantitative techniques. Check your score and rank.");
      step("Register for counselling",local?"Use the AP counselling notice. Verify your certificates, submit five-year law college choices and check allotment.":"If invited, register with the Consortium, rank your NLU preferences and respond to each allotment by its deadline.");
      step("Join a recognised law degree","Complete admission formalities. Study in a five-year integrated programme and seek supervised internships.");
      step(g.title,g.action);
    }else if(goal==="ca"){
      step("Register for CA Foundation","Check ICAI’s registration deadline, Class 12 eligibility and study-period rule. Use official modules and mock tests.");
      step("Clear Foundation","Check your result. After meeting Class 12 and Foundation conditions, enrol for CA Intermediate and complete the study period.");
      step("Clear Intermediate","Complete both groups and prescribed training courses as ICAI requires before starting practical training.");
      step("Practical training and Final","Complete practical training, mandatory courses and modules. Apply for Final when eligible and pass the required groups.");
      step("Apply for ICAI membership","Meet ICAI membership requirements before using the CA designation. This is a professional exam route, not a college seat allotment.");
    }else if(course==="defence"){
      step("Check UPSC eligibility","Read the current NDA & NA notice for age, nationality, marital status, education and medical standards. Naval and Air Force wings require PCM.");
      step("Apply and write the exam","Register with UPSC. All wings take mathematics and the General Ability Test, even if you did not choose Class 12 maths.");
      step("Check the written result","If shortlisted, follow the official instructions for the Services Selection Board (SSB) process.");
      step("Complete selection","Complete required assessments and medical checks. Merit, eligibility, preferences and vacancies determine selection.");
      step("Join training if selected","Follow your joining letter. Complete academy and service-specific training before commissioning. This is a service commitment.");
    }else if(["architecture","design","hotel","education"].includes(course)){
      const spec={
        architecture:["Confirm the current physics, maths and other subject rules. Use NATA for institutions accepting it.","Follow the relevant state or college admissions process. NATA is an aptitude test, not central seat allotment.","Complete the five-year degree and practical training. Follow Council of Architecture registration rules to use the architect title."],
        design:["For NID B.Des, check age and qualification rules. Register for DAT Prelims with your preferred programme.","If shortlisted, complete DAT Mains. Follow the final merit list and campus preference, allotment and document instructions.","Build a portfolio showing the problem, sketches, feedback and final design. Apply for studio internships."],
        hotel:["Check Class 12 English eligibility and register for NCHM JEE for participating institutes.","Register separately for the notified counselling rounds. Enter institute preferences and check seat allotment.","Build guest service skills, complete industry training and apply for hotel trainee positions."],
        education:["Find a participating ITEP institution with this combination and school stage. Check Class 12 subjects and select the correct NCET papers.","Use your NCET result to apply under the participating institution’s rules. Check its merit list and counselling.","Complete supervised teaching practice. Check teacher eligibility tests and recruitment rules for the intended post."]
      }[course];
      step("Apply for "+currentGuide.name,spec[0]);
      step("Take the test","Download your admit card, follow exam instructions and save your result. Check the next stage directly with the admissions authority.");
      step("Follow the selection process",spec[1]);
      step("Confirm your place","If offered a seat, complete document checks, fees and reporting by the notice deadline.");
      step(degree+" · "+time,spec[2]);
    }else if(isGeneral){
      step("Check your degree requirements","Look up the exact subjects and marks for "+degree+". Some courses require maths, an aptitude test or a portfolio. Select a route accepted by that college.");
      if(method==="cuet"){
        step("Apply for CUET UG","Select the language, domain subjects and aptitude test required by your target programme. Take the exam and download the scorecard.");
        step("Apply to each university","Register on each university’s own admissions portal with your score. Submit preferences and check the programme merit list.");
      }else{
        step("Apply using Class 12 marks","For participating AP degree colleges, follow the current OAMDC notice. For direct merit, apply on the college website. An entrance test is not universal.");
        step("Check your merit and choices","Verify documents, enter college and course preferences where required and check the list. Complete any separate portfolio or skill assessment.");
      }
      step("Accept an offer","Check recognition, total costs and subjects. If selected, complete reporting and fee steps before the deadline.");
      step("Complete your degree · "+time,fullDegree?g.desc+" Build a portfolio and seek a supervised internship.":g.action);
    }else{
      step("Complete Class 12","Keep your skill certificate, practical record and examples of your work. Check the minimum age for supervised work.");
      step("Compare opportunities",c.action);
      step("Apply and attend selection","Use verified openings. Prepare a one-page CV, practise an interview and complete any required skills assessment.");
      step("Read the offer","Check duties, supervisor, training period and stipend or pay. Ask a parent or teacher to help review the terms.");
      step("Build real experience",g.action);
    }
  }
  if(eng)focus=branches[branch][1];
  else if(!isTrade)focus=g.desc;
  if(c.refs)ref(...c.refs.filter(k=>k!=="cuet"&&k!=="clat"));
  if(g.refs)ref(...g.refs.filter(k=>k!=="cuet"));
  if(["bams","bhms"].includes(goal))refs.delete("mcc");
  if(root==="open")ref("nios");
  if(method==="state"||method==="ecet")ref("apcoun");
  guideKeys.forEach(k=>ref(guides[k].official));
  if(isTrade)firstTask="Compare recognised institutes, practical facilities and placements. Confirm the exact trade or branch is offered.";
  if(course==="defence"||goal==="ca")firstTask="Read the latest eligibility notice with a teacher or guardian. Mark the application and result dates on a calendar.";
  const p={ids,r,f,c,g,title,sub,degree,method,methods,time,branch,branchList,jobs,job,sections,guideKeys,refs:[...refs],focus,backup,state,eng};
  p.toWork=eng?(branch==="Computer Science"?
    "Learn coding in year 1 and practise algorithms, SQL and Git in year 2. Build a team project and seek an internship in year 3. Practise interviews and apply for jobs in year 4.":
    "Learn the basics in year 1 and try a branch project in year 2. Seek an internship in year 3. In year 4, show your work and apply for placements or graduate trainee roles."):
    course==="medicine"?"Finish the approved course, clinical rotations and internship. Confirm registration and licensing requirements before applying for eligible posts. Specialisation requires further study.":
    course==="defence"?"Follow the official training pathway. Commissioning and assignment depend on completing all service requirements.":
    isTrade?"Keep a record of supervised projects. Confirm the age, trade certificate and licence required for the job. Ask the placement cell about apprenticeships or trainee openings.":
    "Start with course projects. Get feedback from a mentor, seek supervised experience and compare three entry-level openings. Check any extra qualifications before applying.";
  p.roles=jobs.map(name=>({name,...jobProfile(name,p)}));
  p.chosen=p.roles.find(role=>role.name===job);
  p.actions=[firstTask,check,currentGuide.paid?"Try a free lesson and one timed practice set before choosing any paid course.":"Write down the official next deadline and your backup option.",p.chosen.project];
  p.route=[r.title,f.title,c.title,g.title].join("  /  ");
  return p;
}
for(const ids of allPaths){
  const p=assemble(ids);
  const terms=nodes(ids).map((n,i)=>[n.title,n.desc,subjectAliases[ids[i]]||""].join(" ")).join(" ");
  searchIndex.set(ids.join("/"),normalise([terms,...p.guideKeys.map(k=>guides[k].name),...p.methods.map(k=>guides[k].name),...p.jobs,...p.branchList].join(" ")));
}
