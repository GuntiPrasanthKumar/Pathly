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

function getNotice(){
  return tPlannerText("notice",notice);
}
function getPreferenceExample(branchCode){
  return tPlannerText("preferenceExample",preferenceExample).replaceAll("CSE",branchCode);
}

function assemble(ids,preferences={}){
  const [r,f,c,g]=tNodes(ids),[root,field,course,goal]=ids;
  const [rawR,rawF,rawC,rawG]=nodes(ids);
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
  const enTitle=eng?(goal==="state"?"B.Tech through AP EAPCET":goal==="iit"?"B.Tech at an IIT":goal==="nit"?"B.Tech at an NIT or IIIT":goal==="vit"?"B.Tech through VITEEE":goal==="bits"?"B.E. through BITSAT":"University engineering"):fullDegree?rawG.title:root==="integrated"?"Integrated B.Tech":isTrade?rawF.title:rawC.title;
  const title=eng?(
    goal==="state"?tPlannerText("title_state","B.Tech through AP EAPCET"):
    goal==="iit"?tPlannerText("title_iit","B.Tech at an IIT"):
    goal==="nit"?tPlannerText("title_nit","B.Tech at an NIT or IIIT"):
    goal==="vit"?tPlannerText("title_vit","B.Tech through VITEEE"):
    goal==="bits"?tPlannerText("title_bits","B.E. through BITSAT"):
    tPlannerText("title_private","University engineering")
  ):fullDegree?g.title:root==="integrated"?tPlannerText("title_integrated","Integrated B.Tech"):isTrade?f.title:c.title;
  const branchLabel=branch?tBranchName(branch):"";
  const jobLabel=tJobName(job);
  const sub=eng?branchLabel+" · "+jobLabel:fullDegree?jobLabel:g.title+" · "+jobLabel;
  const sections=[], step=(key,enTitle,enBody,vars)=>sections.push(tStep(key,enTitle,enBody,vars));
  const start=f.title.split(" · ")[0];
  let guideKeys=[method], backup=g.backup;
  const refs=new Set(),ref=(...arr)=>arr.forEach(k=>refs.add(k));
  const currentGuide=tGuide(method);
  if(!guides[method])throw Error("Guide missing for "+ids);
  const check=tPlannerText("check","Check the admission notice for required subjects, minimum marks and dates. Keep your marksheets and required certificates ready.");
  let focus=c.desc,firstTask=tPlannerText("firstTask_default","Compare three colleges. Check recognition, fees, labs, travel and scholarships with a teacher or parent.");
  if(root==="diploma"){
    guideKeys=["poly",method==="ecet"?"ecet":"work"];ref("poly","apcoun");
    step("diploma_1","After Class 10 · AP POLYCET","For Andhra Pradesh polytechnic seats, check eligibility and apply for POLYCET. Revise Class 10 maths, physics and chemistry.");
    step("diploma_2","Get your rank and register","Download your result. Register for diploma counselling, follow fee instructions and verify certificates.");
    step("diploma_3","Choose college and branch","List {field} at colleges you would join, in preference order. Your rank, category and vacancies affect allotment.",{field:f.title});
    step("diploma_4","Confirm your seat","If allotted, download the order, follow the reporting instructions and join the college by its deadline.");
    step("diploma_5","Complete the diploma · 3 years","{action}",{action:f.action});
    if(method==="ecet"){
      step("diploma_ecet_1","Write AP ECET","Check which B.Tech branches accept your diploma. Apply for the correct ECET paper and take the test.");
      step("diploma_ecet_2","Enter B.Tech in year 2","Use your rank for separate lateral-entry counselling. Verify records, list eligible branches and report if allotted. Usually three years remain.");
      backup=tPlannerText("diploma_ecet_backup","You could also apply for diploma apprenticeships through NATS or eligible technician roles.");
    }else{
      if(course.endsWith("training")){
        step("diploma_work_apprentice","Apply for an apprenticeship","{action}",{action:c.action});
      }else{
        step("diploma_work_trainee","Apply for trainee roles","{action}",{action:c.action});
      }
    }
    focus=g.action;
  }else if(root==="iti"){
    guideKeys=["iti","work"];ref("dgt","dgts");
    step("iti_1","After Class 10 · Find an ITI","Check the minimum age and required subjects for {field}. Compare affiliated Industrial Training Institutes near you.",{field:f.title});
    step("iti_2","Apply through your state","Follow the ITI admission notice. Check whether selection is based on school marks or a test. AP EAPCET is not the ITI route.");
    step("iti_3","Check the selection list","Submit institute and trade choices as instructed. If allotted, verify your certificates and report before the last date.");
    step("iti_4","Learn your trade · {time}","{action}",{time:f.time,action:f.action});
    step("iti_5","{courseTitle}","{action}",{courseTitle:c.title,action:c.action});
    step("iti_6","Start supervised work","{desc} Confirm the role’s age, safety and licensing rules.",{desc:g.desc});
    focus=g.action;
  }else if(root==="integrated"){
    guideKeys=["rgukt",method==="gate"?"gate":"work"];ref("rgukt");
    step("int_1","Apply to RGUKT AP after Class 10","Use the current six-year programme notice. Check SSC merit rules, eligibility and the residential costs. This is separate from IIT admission.");
    step("int_2","Confirm your campus","Check the selection list. If called, complete verification and follow the joining instructions on your offer.");
    step("int_3","Pre-university · 2 years","Complete the foundation in maths, science and communication. Follow the university’s academic progression rules.");
    step("int_4","Choose an engineering branch","Aim for {field}. Actual allocation depends on university rules, performance and vacancies.",{field:f.title});
    step("int_5","B.Tech · 4 years","{action}",{action:g.action});
    if(method==="gate"){
      step("int_6_gate","{courseTitle}","If required, check your target M.Tech programme, choose the right GATE paper and apply. Use the result in separate college applications or counselling.",{courseTitle:c.title});
    }else{
      step("int_6_work","{courseTitle}","{action}",{courseTitle:c.title,action:c.action});
    }
    focus=g.desc;
  }else{
    if(root==="open"){
      step("base_open","After Class 10 · NIOS","Plan {field} with required languages and practicals. Check NIOS certification rules, including the two-year gap, and target college eligibility.",{field:f.title});
    }else if(root==="voc"){
      step("base_voc","Classes 11–12 · {field}","Take a recognised senior secondary course with this skill. {action}",{field:f.title,action:f.action});
    }else if(["bipc","pcmb"].includes(field)){
      step("base_inter_bio","After Class 10 · {start} for 2 years","{desc} Include English and the required practicals.",{start,desc:f.desc});
    }else{
      step("base_inter_gen","After Class 10 · {start} for 2 years","{desc} Complete Class 11 and 12 at a recognised school or junior college.",{start,desc:f.desc});
    }
    if(state){
      step("state_1","Apply and take AP EAPCET","For participating Andhra Pradesh colleges, register for the Engineering paper during Class 12. Download your hall ticket and take the maths, physics and chemistry test.");
      step("state_2","Get your result and rank","Save your rank card. Your rank helps decide your turn in counselling. A rank alone does not give you a college seat.");
      step("state_3","Register for counselling","Apply separately for AP engineering counselling. Follow the processing fee instructions and get your certificates verified.");
      step("state_4","Enter web options","A web option is a college plus a branch. List your favourite first, then backups you would accept. Save your choices before the deadline.");
      step("state_5","Check your allotment","Rank, eligibility, reservation rules, choices and available seats decide the offer. If you get no seat, check later rounds and backup applications.");
      step("state_6","Confirm and join · B.Tech, 4 years","If allotted, download the seat order. Follow fee instructions, complete online self-reporting and report to the college on time.");
      backup=tPlannerText("state_backup","Consider JEE Main or separate university applications alongside AP EAPCET. Their deadlines may come before your result.");
    }else if(eng&&["iit","nit"].includes(goal)){
      const advanced=goal==="iit";
      guideKeys=advanced?["jee","advanced"]:["jee"];
      step("jee_1","Apply for JEE Main Paper 1","Register with NTA during the application window. Prepare maths, physics and chemistry and take the B.E. / B.Tech paper.");
      if(advanced){
        step("jee_adv_check","Check JEE Advanced eligibility","For the usual Indian applicant route, meet the Main shortlisting rule and check Class 12 year, age, attempts and other conditions.");
        step("jee_adv_take","Take JEE Advanced","Register separately and appear for both compulsory papers. Check your result and qualifying rank.");
      }else{
        step("jee_nit_rank","Download your JEE Main rank","Use your Paper 1 result for participating NITs, IIITs and other institutes. JEE Advanced is not required for this route.");
      }
      step("jee_josaa","Register with JoSAA","Check the Class 12 performance and programme rules. List eligible institute and branch pairs in the order you want them.");
      step("jee_allot","Check allotment and respond","Rank, choices, seat category and vacancies determine the offer. Follow the round’s acceptance, fee and document instructions.");
      step("jee_join","Report and start B.Tech","Meet the institute’s reporting deadline. Complete the four-year degree with projects and internships.");
    }else if(eng&&goal==="vit"){
      step("vit_1","Apply for VITEEE","Check subject eligibility, register with VIT and complete slot booking and hall ticket steps as instructed.");
      step("vit_2","Take the test and check your rank","Use the VIT results portal to find your counselling phase. Read the fee category rules with a parent or teacher.");
      step("vit_3","Rank your preferences","List campuses, eligible branches and fee categories you can afford. Availability depends on rank and choices.");
      step("vit_4","Confirm an offer","Follow your provisional allotment letter, fee deadlines, document checks and campus reporting instructions.");
      step("vit_5","Complete B.Tech · 4 years","Try a foundation project, choose electives and apply for internships in your branch.");
    }else if(eng&&goal==="bits"){
      step("bits_1","Register for BITSAT","Check PCM, English, marks and Class 12 year rules. Prepare maths, physics, chemistry, English and logical reasoning.");
      step("bits_2","Take BITSAT and check your score","Read the admission calendar. A test score alone does not complete the BITS application.");
      step("bits_3","Submit marks and preferences","Complete the admission form with your board marks and permitted campus and programme choices in preference order.");
      step("bits_4","Check each allotment round","Review each iteration for offers or wait-list status. Respond by the payment and reporting deadlines in your offer.");
      step("bits_5","Complete the B.E. · 4 years","Check the exact branch title at your campus. Build projects and seek supervised industry experience.");
    }else if(eng){
      if(method==="jee"){
        step("priv_1_jee","Find the accepted route","Confirm the university accepts JEE Main Paper 1. Apply, take the test and download your scorecard.");
      }else{
        step("priv_1_direct","Find the accepted route","Check whether the college uses Class 12 marks or its own entrance test. For VITEEE or BITSAT, return to the previous screen for a detailed plan.");
      }
      step("priv_2","Apply to the university","Submit your records and any required score directly. If it runs its own test, use its syllabus and complete that test first.");
      step("priv_3","Check the merit list","Follow the university’s branch preference and allotment process. Confirm recognition, total fees and refund rules.");
      step("priv_4","Accept and join","If offered a place, submit your documents and follow the fee and reporting deadlines.");
      step("priv_5","Complete B.Tech · 4 years","Learn branch fundamentals, build two projects and apply for internships.");
    }else if(course==="medicine"){
      const ayush=["bams","bhms"].includes(goal);
      step("med_1","Apply for NEET UG","Check age, subjects and qualifying marks in the current NTA bulletin. Register, download the admit card and take the test.");
      step("med_2","Download your scorecard","Check your rank and qualification status. Qualifying lets you compete for seats. It does not guarantee admission.");
      if(ayush){
        step("med_3_ayush","Register for counselling","Check AACCC for participating AYUSH seats and your state AYUSH authority for state seats. Register separately where eligible.");
      }else{
        step("med_3_mcc","Register for counselling","Check MCC for eligible All India or participating seats. For AP state seats, follow Dr NTR University notices. Register separately where eligible.");
      }
      step("med_4","Choose colleges and check allotment","Enter college and course choices in preference order. Check the allotment result, verify documents and report on time if selected.");
      if(goal==="doctor"){
        step("med_5_doctor","{goalTitle} · {time}","Complete medical studies and the compulsory rotating internship. Meet registration and licensing rules before independent practice.",{goalTitle:g.title,time});
      }else if(goal==="dentist"){
        step("med_5_dentist","{goalTitle} · {time}","Complete dental studies and the compulsory internship. Meet registration requirements before practice.",{goalTitle:g.title,time});
      }else{
        step("med_5_other","{goalTitle} · {time}","{action}",{goalTitle:g.title,time,action:g.action});
      }
      ref("ntr");
    }else if(course==="nurse"||course==="allied"){
      if(course==="nurse"){
        step("nurse_1","Check the current AP prospectus","For AP B.Sc Nursing, the 2026–27 main route required NEET UG appearance. Check this year’s test and quota rules. Special-round exceptions may change.");
      }else{
        step("allied_1","Check the current AP prospectus","Open the prospectus for {goalTitle}. Check PCB and English, age, and whether selection uses Class 12 marks or an entrance score.",{goalTitle:g.title});
      }
      if(method==="neet"){
        step("nurse_2_neet","Take NEET UG","Apply to NTA, sit the exam and save the scorecard. An exam application does not register you for nursing admission.");
      }else{
        step("nurse_2_health","Meet the selection rules","If a test is required, apply separately. If admission uses school marks, keep the required marksheets ready. Verify eligibility before paying.");
      }
      step("nurse_3","Apply for the course","Register with the relevant health university or college. Upload certificates and check the provisional merit list for corrections.");
      step("nurse_4","Enter preferences and join","Choose eligible colleges, check allotment and report with originals as directed. Compare clinical training and recognition.");
      if(course==="nurse"){
        step("nurse_5","B.Sc Nursing · 4 years","Complete supervised placements and apply for the required nursing registration before practice.");
      }else{
        step("allied_5","Finish clinical training","Complete the degree and prescribed internship. Check the professional registration and scope of practice for your chosen role.");
      }
      ref("ntr");
    }else if(["pharma","pharmd","agriculture","animal"].includes(course)){
      const vet=goal==="bvsc", ph=["pharma","pharmd"].includes(course);
      if(vet&&method==="neet")ref("vci");
      if(vet){
        step("agri_1_vet","Confirm your subject group","AP state veterinary seats and All India quota seats use different admission processes. Verify the university or quota notice for your year.");
      }else{
        step("agri_1_other","Confirm your subject group","Check the course’s current Class 12 requirements and paper group. Do not assume every course accepts both MPC and BiPC.");
      }
      if(method==="neet"){
        step("agri_2_neet","Take {guideName}","For eligible All India veterinary quota seats, apply for NEET UG and download your scorecard.",{guideName:currentGuide.name});
      }else if(method==="state"){
        step("agri_2_state","Take {guideName}","Apply for the engineering stream for eligible MPC seats. Prepare maths, physics and chemistry.",{guideName:currentGuide.name});
      }else{
        step("agri_2_bipc","Take {guideName}","For the eligible AP BiPC route, take the paper covering botany, zoology, physics and chemistry.",{guideName:currentGuide.name});
      }
      if(vet){
        if(method==="neet"){
          step("agri_3_vet_neet","Get the rank and apply separately","Follow Veterinary Council of India quota notices for registration. Veterinary counselling is separate from MCC medical counselling.");
        }else{
          step("agri_3_vet_state","Get the rank and apply separately","Follow SVVU state quota notices. Register with your AP EAPCET result and required certificates.");
        }
      }else if(ph){
        step("agri_3_ph","Get the rank and apply separately","Follow the pharmacy counselling notice for your stream. Register with your rank, verify certificates and check the approved college list.");
      }else{
        step("agri_3_other","Get the rank and apply separately","Apply to the relevant university using the accepted score. Check its own application window, merit list and counselling schedule.");
      }
      step("agri_4","Choose and confirm a seat","Follow the relevant web or in-person counselling process. Check allotment, confirm your seat and report by the stated deadline.");
      const degTime=degree+(time?" · "+time:"");
      if(vet){
        step("agri_5_vet","{degTime}","{action}",{degTime,action:g.action});
      }else if(ph){
        step("agri_5_ph","{degTime}","Choose a PCI-approved programme. Finish the required practical work or internship and meet State Pharmacy Council rules for pharmacist practice.",{degTime});
      }else{
        step("agri_5_other","{degTime}","Complete field or industry training and record your project work for internships.",{degTime});
      }
      ref("apcoun");
    }else if(course==="law"){
      const local=method==="aplaw";
      if(local){
        step("law_1_ap","Apply for AP LAWCET","Choose the five-year law paper after Class 12. The three-year LLB route requires a previous degree.");
        step("law_2_ap","Take the test and get your rank","Practise mental ability, current affairs and legal aptitude. Download the rank card after results.");
        step("law_3_ap","Register for counselling","Use the AP counselling notice. Verify your certificates, submit five-year law college choices and check allotment.");
      }else{
        step("law_1_clat","Apply for CLAT UG","Check participating National Law Universities and Class 12 criteria. Register for the undergraduate exam.");
        step("law_2_clat","Take the test and get your rank","Practise reading, current affairs, legal and logical reasoning and quantitative techniques. Check your score and rank.");
        step("law_3_clat","Register for counselling","If invited, register with the Consortium, rank your NLU preferences and respond to each allotment by its deadline.");
      }
      step("law_4","Join a recognised law degree","Complete admission formalities. Study in a five-year integrated programme and seek supervised internships.");
      step("law_5","{goalTitle}","{action}",{goalTitle:g.title,action:g.action});
    }else if(goal==="ca"){
      step("ca_1","Register for CA Foundation","Check ICAI’s registration deadline, Class 12 eligibility and study-period rule. Use official modules and mock tests.");
      step("ca_2","Clear Foundation","Check your result. After meeting Class 12 and Foundation conditions, enrol for CA Intermediate and complete the study period.");
      step("ca_3","Clear Intermediate","Complete both groups and prescribed training courses as ICAI requires before starting practical training.");
      step("ca_4","Practical training and Final","Complete practical training, mandatory courses and modules. Apply for Final when eligible and pass the required groups.");
      step("ca_5","Apply for ICAI membership","Meet ICAI membership requirements before using the CA designation. This is a professional exam route, not a college seat allotment.");
    }else if(course==="defence"){
      step("def_1","Check UPSC eligibility","Read the current NDA & NA notice for age, nationality, marital status, education and medical standards. Naval and Air Force wings require PCM.");
      step("def_2","Apply and write the exam","Register with UPSC. All wings take mathematics and the General Ability Test, even if you did not choose Class 12 maths.");
      step("def_3","Check the written result","If shortlisted, follow the official instructions for the Services Selection Board (SSB) process.");
      step("def_4","Complete selection","Complete required assessments and medical checks. Merit, eligibility, preferences and vacancies determine selection.");
      step("def_5","Join training if selected","Follow your joining letter. Complete academy and service-specific training before commissioning. This is a service commitment.");
    }else if(["architecture","design","hotel","education"].includes(course)){
      const spec={
        architecture:[
          ["spec_arch_1","Confirm the current physics, maths and other subject rules. Use NATA for institutions accepting it."],
          ["spec_arch_3","Follow the relevant state or college admissions process. NATA is an aptitude test, not central seat allotment."],
          ["spec_arch_5","Complete the five-year degree and practical training. Follow Council of Architecture registration rules to use the architect title."]
        ],
        design:[
          ["spec_design_1","For NID B.Des, check age and qualification rules. Register for DAT Prelims with your preferred programme."],
          ["spec_design_3","If shortlisted, complete DAT Mains. Follow the final merit list and campus preference, allotment and document instructions."],
          ["spec_design_5","Build a portfolio showing the problem, sketches, feedback and final design. Apply for studio internships."]
        ],
        hotel:[
          ["spec_hotel_1","Check Class 12 English eligibility and register for NCHM JEE for participating institutes."],
          ["spec_hotel_3","Register separately for the notified counselling rounds. Enter institute preferences and check seat allotment."],
          ["spec_hotel_5","Build guest service skills, complete industry training and apply for hotel trainee positions."]
        ],
        education:[
          ["spec_edu_1","Find a participating ITEP institution with this combination and school stage. Check Class 12 subjects and select the correct NCET papers."],
          ["spec_edu_3","Use your NCET result to apply under the participating institution’s rules. Check its merit list and counselling."],
          ["spec_edu_5","Complete supervised teaching practice. Check teacher eligibility tests and recruitment rules for the intended post."]
        ]
      }[course];
      step("spec_1_wrap","Apply for {guideName}",spec[0][1],{guideName:currentGuide.name});
      // Allow override of body via spec key when translated:
      sections[sections.length-1].body=tStep(spec[0][0],"",spec[0][1]).body;
      step("spec_2","Take the test","Download your admit card, follow exam instructions and save your result. Check the next stage directly with the admissions authority.");
      step("spec_3_wrap","Follow the selection process",spec[1][1]);
      sections[sections.length-1].body=tStep(spec[1][0],"",spec[1][1]).body;
      step("spec_4","Confirm your place","If offered a seat, complete document checks, fees and reporting by the notice deadline.");
      step("spec_5_wrap","{degree} · {time}",spec[2][1],{degree,time});
      sections[sections.length-1].body=tStep(spec[2][0],"",spec[2][1]).body;
    }else if(isGeneral){
      step("gen_1","Check your degree requirements","Look up the exact subjects and marks for {degree}. Some courses require maths, an aptitude test or a portfolio. Select a route accepted by that college.",{degree});
      if(method==="cuet"){
        step("gen_2_cuet","Apply for CUET UG","Select the language, domain subjects and aptitude test required by your target programme. Take the exam and download the scorecard.");
        step("gen_3_cuet","Apply to each university","Register on each university’s own admissions portal with your score. Submit preferences and check the programme merit list.");
      }else{
        step("gen_2_merit","Apply using Class 12 marks","For participating AP degree colleges, follow the current OAMDC notice. For direct merit, apply on the college website. An entrance test is not universal.");
        step("gen_3_merit","Check your merit and choices","Verify documents, enter college and course preferences where required and check the list. Complete any separate portfolio or skill assessment.");
      }
      step("gen_4","Accept an offer","Check recognition, total costs and subjects. If selected, complete reporting and fee steps before the deadline.");
      if(fullDegree){
        step("gen_5_full","Complete your degree · {time}","{desc} Build a portfolio and seek a supervised internship.",{time,desc:g.desc});
      }else{
        step("gen_5_other","Complete your degree · {time}","{action}",{time,action:g.action});
      }
    }else{
      step("other_1","Complete Class 12","Keep your skill certificate, practical record and examples of your work. Check the minimum age for supervised work.");
      step("other_2","Compare opportunities","{action}",{action:c.action});
      step("other_3","Apply and attend selection","Use verified openings. Prepare a one-page CV, practise an interview and complete any required skills assessment.");
      step("other_4","Read the offer","Check duties, supervisor, training period and stipend or pay. Ask a parent or teacher to help review the terms.");
      step("other_5","Build real experience","{action}",{action:g.action});
    }
  }
  if(eng)focus=tBranchFocus(branch);
  else if(!isTrade)focus=g.desc;
  if(c.refs)ref(...c.refs.filter(k=>k!=="cuet"&&k!=="clat"));
  if(g.refs)ref(...g.refs.filter(k=>k!=="cuet"));
  if(["bams","bhms"].includes(goal))refs.delete("mcc");
  if(root==="open")ref("nios");
  if(method==="state"||method==="ecet")ref("apcoun");
  guideKeys.forEach(k=>ref(guides[k].official));
  if(isTrade)firstTask=tPlannerText("firstTask_trade","Compare recognised institutes, practical facilities and placements. Confirm the exact trade or branch is offered.");
  if(course==="defence"||goal==="ca")firstTask=tPlannerText("firstTask_notice","Read the latest eligibility notice with a teacher or guardian. Mark the application and result dates on a calendar.");
  const p={ids,r,f,c,g,title,enTitle,sub,degree,method,methods,time,branch,branchList,jobs,job,sections,guideKeys,refs:[...refs],focus,backup,state,eng};
  p.toWork=eng?(branch==="Computer Science"?
    tPlannerText("toWork_eng_cs","Learn coding in year 1 and practise algorithms, SQL and Git in year 2. Build a team project and seek an internship in year 3. Practise interviews and apply for jobs in year 4."):
    tPlannerText("toWork_eng_other","Learn the basics in year 1 and try a branch project in year 2. Seek an internship in year 3. In year 4, show your work and apply for placements or graduate trainee roles.")):
    course==="medicine"?tPlannerText("toWork_med","Finish the approved course, clinical rotations and internship. Confirm registration and licensing requirements before applying for eligible posts. Specialisation requires further study."):
    course==="defence"?tPlannerText("toWork_def","Follow the official training pathway. Commissioning and assignment depend on completing all service requirements."):
    isTrade?tPlannerText("toWork_trade","Keep a record of supervised projects. Confirm the age, trade certificate and licence required for the job. Ask the placement cell about apprenticeships or trainee openings."):
    tPlannerText("toWork_default","Start with course projects. Get feedback from a mentor, seek supervised experience and compare three entry-level openings. Check any extra qualifications before applying.");
  p.roles=jobs.map(name=>({id:name,name:tJobName(name),...tJobProfile(name,p)}));
  p.chosen=p.roles.find(role=>role.id===job);
  const thirdTask=currentGuide.paid
    ?tPlannerText("task_paid","Try a free lesson and one timed practice set before choosing any paid course.")
    :tPlannerText("task_deadline","Write down the official next deadline and your backup option.");
  p.actions=[firstTask,check,thirdTask,p.chosen.project];
  p.route=[r.title,f.title,c.title,g.title].join("  /  ");
  return p;
}

function buildSearchIndex(){
  searchIndex.clear();
  for(const ids of allPaths){
    const p=assemble(ids);
    const enList=nodes(ids);
    const trList=tNodes(ids);
    const terms=enList.map((n,i)=>{
      const tr=trList[i];
      return [n.title,n.desc,tr.title,tr.desc,subjectAliases[ids[i]]||""].join(" ");
    }).join(" ");
    const extraTerms=[
      ...p.guideKeys.map(k=>guides[k].name+" "+tGuide(k).name),
      ...p.methods.map(k=>guides[k].name+" "+tGuide(k).name),
      ...p.jobs,
      ...p.jobs.map(tJobName),
      ...p.branchList,
      ...p.branchList.map(tBranchName)
    ].join(" ");
    searchIndex.set(ids.join("/"),normalise(terms+" "+extraTerms));
  }
}
buildSearchIndex();
