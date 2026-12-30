"use strict";
// Original path keys remain valid for existing bookmarks.
const branches={
  "Computer Science":["CSE","Programming, databases and networks","Software developer, Data analyst, QA engineer, Front-end developer, AI/ML engineer, Cloud engineer, Security analyst, Mobile app developer"],
  "Information Technology":["IT","Applications, systems and databases","Application developer, IT support analyst, Cloud associate, Database support analyst"],
  "AI & Data Science":["AI & DS","Python, statistics and machine learning","Data analyst, Data engineer, AI/ML engineer, Software developer"],
  "Electronics":["ECE","Signals, embedded systems and communication","Embedded engineer, Electronics test engineer, Telecom engineer, VLSI engineer"],
  "Electrical":["EEE","Motors, power grids and electrical controls","Electrical design trainee, Power systems engineer, Controls engineer, Solar project engineer"],
  "Mechanical":["ME","CAD, materials and production","Mechanical design trainee, Production engineer, Quality engineer, Maintenance engineer"],
  "Civil":["CE","Structures, construction and planning","Site engineer, CAD technician, Estimation engineer, Structural designer"],
  "Chemical":["Chemical","Process design, materials and plant operations","Process engineer trainee, Production engineer, Quality analyst"],
  "Aerospace":["Aerospace","Flight, structures and simulation","Design trainee, Simulation engineer, Aerospace systems engineer"],
  "Biotechnology":["Biotech","Biology, data and industrial processes","Bioprocess trainee, Quality control analyst, Research assistant"],
  "Automobile":["Auto","Vehicle systems and manufacturing","Vehicle test trainee, Automotive design engineer, Service engineer"],
  "Robotics & Mechatronics":["Robotics","Mechanisms, sensors and control systems","Automation trainee, Robotics engineer, Controls engineer"],
  "Instrumentation":["EIE","Measurement, sensors and industrial automation","Instrumentation trainee, Calibration engineer, Control systems engineer"],
  "Mining":["Mining","Geology, mine planning and industrial safety","Mine planning trainee, Survey assistant, Mineral processing engineer"],
  "Food Technology":["Food tech","Food quality, packaging and processing","Food quality trainee, Production supervisor, Packaging technologist"],
  "Metallurgy":["Materials","Alloys, production and materials testing","Materials test trainee, Metallurgist, Quality engineer"],
  "Environmental Engineering":["Environmental","Water systems and sustainability","Environmental project trainee, Water treatment engineer, Sustainability analyst"],
  "Agricultural Engineering":["Agri tech","Farm equipment, soil and water systems","Farm machinery trainee, Irrigation engineer, Precision farming associate"]
};
const engAdmit={
  state:["AP EAPCET","For Andhra Pradesh engineering seats. Take the MPC paper, get a rank and register for counselling.","AP EAPCET result","pin",1,["eap","apcoun"]],
  iit:["IITs · JEE Advanced","Qualify through JEE Main, write Advanced if eligible, then fill JoSAA choices.","IIT admission","campus",0,["jee","adv","josaa"]],
  nit:["NITs & IIITs · JEE Main","Use your JEE Main rank for participating institutes through JoSAA.","NIT or IIIT admission","campus",2,["jee","josaa"]],
  vit:["VIT · VITEEE","Apply for VIT’s entrance test, then choose a campus, branch and fee category.","VIT admission","book",4,["viteee"]],
  bits:["BITS · BITSAT","Take BITSAT for B.E. programmes and submit a separate preference form.","BITS admission","chart",3,["bit"]],
  private:["Other universities","Check whether your university uses Class 12 marks, JEE Main or its own exam.","University admission","book",5,["ugc","aicte"]]
};
Object.entries(engAdmit).forEach(([id,[title,desc,heading,icon,tone,refs]])=>{
  if(!targets[id])goal(id,title,desc,desc,"Try the official sample paper.","Keep a state or national engineering admission option open.",icon,tone,refs);
  Object.assign(targets[id],{title,desc,icon,tone,refs});
});
courses.engineering.children=Object.keys(engAdmit);
courses.engineering.ask="How would you like to enter engineering?";
courses.engineering.desc="Explore AP EAPCET, IITs, NITs or private universities. Compare CSE and other branches.";
courses.medicine.desc="Compare MBBS, BDS, Ayurveda and Homoeopathy through NEET UG.";
courses.medicine.title="Medicine & allied systems";
courses.medicine.time="5–5½ years";
courses.law.action="Compare five-year law programmes. AP LAWCET and CLAT UG serve different colleges. Verify Bar Council recognition before applying.";
courses.pharma.action="Check Class 12 subjects and English requirements. Use the correct AP EAPCET stream for participating AP seats. Verify Pharmacy Council approval.";
courses.nurse.action="Confirm PCB, English, marks and age. Read the current university and quota-specific nursing prospectus before choosing a test.";
courses.nurse.desc="Train for patient care in hospitals or communities. Check the current nursing entrance rules.";
const newCareers={};
function extra(id,title,desc,roles,project,icon,tone,time="",refs=[],action=""){
  goal(id,title,desc,action||desc,project,"Compare a related course with a different entry route. Check its eligibility and deadlines before applying.",icon,tone,refs,time);
  newCareers[id]=roles;
}
extra("bams","Ayurveda · BAMS","Study the Ayurvedic system of medicine and its professional scope.","Ayurveda practitioner, Ayurveda research assistant, Ayurveda wellness coordinator","Compare the BAMS syllabus and internship with two other professional courses.","leaf",1,"Usually 5½ years",["ayush"],"Complete an approved BAMS course, supervised internship and applicable registration before practising within your qualification.");
extra("bhms","Homoeopathy · BHMS","Study homoeopathy as a separate professional qualification.","Homoeopathy practitioner, Homoeopathy clinic coordinator, Homoeopathy research assistant","Check the recognition, scope and internship rules of two BHMS colleges.","book",5,"Usually 5½ years",["ayush"],"Complete an approved BHMS course, internship and applicable registration. This qualification has its own scope of practice.");
courses.medicine.children.push("bams","bhms");
const addCourse=(id,title,time,desc,icon,tone,refs,entries,ask="Choose a degree")=>{
  course(id,title,time,desc,desc,icon,tone,refs,entries.map(e=>e[0]),ask);
  for(const e of entries)extra(e[0],e[1],e[2],e[3],e[4],e[5]||icon,e[6]??tone,e[7]||"",e[8]||[],e[9]||"");
};
addCourse("allied","Allied health sciences","Varies by degree","Explore rehabilitation, lab tests, eye care and medical imaging.","pulse",2,["ntr"],[
  ["bpt","Physiotherapy · BPT","Help patients regain movement under professional standards.","Physiotherapist, Rehabilitation team member, Sports physiotherapist","Ask a physiotherapist about supervised clinical rotations and the qualifications for sports rehabilitation."],
  ["bmlt","Medical Lab Technology","Study B.Sc MLT and the systems behind clinical laboratories.","Medical lab technologist, Lab quality assistant, Diagnostics coordinator","Compare hospital training hours and lab placements at three recognised colleges.","flask",1],
  ["optom","Optometry · B.Optom","Study vision testing, lenses and primary eye care.","Optometrist, Optical lab associate, Vision screening coordinator","Interview an optometrist about their training and daily responsibilities.","search",0],
  ["imaging","B.Sc Medical Imaging","Learn to support diagnostic imaging teams.","Imaging technologist, Radiography technologist, Imaging applications associate","Check each course’s clinical placements and radiation safety training.","screen",3],
  ["ot","Occupational Therapy · BOT","Study daily living skills, accessibility and rehabilitation.","Occupational therapist, Rehabilitation associate, Assistive technology adviser","Sketch a more accessible classroom and ask a therapist for feedback.","people",4],
  ["dialysis","B.Sc Dialysis Technology","Study supervised renal care and equipment support.","Dialysis technologist, Renal care assistant, Equipment support associate","Find out which teaching hospitals provide supervised placements.","pulse",5]
]);
addCourse("agriculture","Agriculture & food","Usually 4 years","Explore farm science, food processing, horticulture and fisheries.","leaf",1,["ag"],[
  ["agrisc","B.Sc Agriculture","Study crop production, soil science and farm management.","Agriculture field assistant, Crop adviser, Agricultural extension officer","Create a seasonal crop calendar using your local agriculture department’s data."],
  ["hort","B.Sc Horticulture","Study fruit, vegetable and nursery production.","Nursery supervisor, Horticulture assistant, Landscape planner","Visit a nursery and record how stock is organised.","leaf",5],
  ["foodtech","B.Tech Food Technology","Study food processing, packaging and product quality.","Food quality trainee, Food technologist, Packaging technologist","Compare shelf-life and packaging labels for three packaged foods.","flask",3],
  ["fish","Fisheries Science · B.F.Sc","Learn about fish production, aquatic ecosystems and fisheries management.","Aquaculture trainee, Fisheries field assistant, Seafood quality associate","Compare local fisheries jobs and their degree requirements.","chart",2]
]);
addCourse("animal","Veterinary & dairy sciences","Varies by degree","Explore veterinary practice or dairy processing.","leaf",3,["vet"],[
  ["bvsc","Veterinary Science · BVSc & AH","Train to become a registered veterinarian.","Veterinary doctor, Livestock health officer, Veterinary research assistant","Talk to a registered veterinarian about supervised clinical work and registration.","pulse",1,"About 5½ years",[],"Complete the recognised degree, compulsory internship and veterinary registration before practice."],
  ["dairy","B.Tech Dairy Technology","Study dairy processing, production and quality control.","Dairy production trainee, Quality control analyst, Dairy technologist","Compare dairy plant placements and the exact Class 12 subject rules.","gear",2,"Usually 4 years"]
]);
addCourse("pharmd","Pharm.D","6 years","Explore the professional pharmacy doctorate after Class 12. Check approved colleges.","flask",4,["pci"],[
  ["clinicalph","Clinical pharmacy","Support hospital teams after the required training and registration.","Clinical pharmacist, Drug information associate, Pharmacy services coordinator","Compare hospital placements, fees and pharmacy registration requirements."],
  ["safetyph","Drug safety","Work with medicine safety information and documentation.","Drug safety associate, Medical information associate, Clinical research coordinator","Read a public regulator notice and summarise how it communicates risk.","shield",0]
],"Choose a pharmacy focus");
addCourse("architecture","Architecture · B.Arch","5 years","Design buildings and spaces. Check NATA and accepted subject combinations.","campus",3,["nata","coa"],[
  ["architect","Architecture practice","Design buildings and prepare technical drawings.","Architectural assistant, Registered architect, BIM modeller","Draw your home to scale and create a simple model with cardboard."],
  ["urban","Urban design","Study neighbourhoods, access and public places.","Urban design assistant, GIS assistant, Urban designer","Map the walking route to school and suggest accessible crossings.","pin",1]
],"What would you like to design?");
addCourse("digital","B.Sc Computing & data","3–4 years","Study software, statistics, information systems or data science.","code",0,["ugc"],[
  ["bcs","B.Sc Computer Science","Learn programming, operating systems and databases.","Software developer, QA engineer, Web developer","Build a small attendance tool and document its tests."],
  ["bdata","B.Sc Data Science","Study statistics, Python and modelling.","Data analyst, Business intelligence analyst, Data engineer","Chart a public dataset and write three observations.","chart",2],
  ["bit","B.Sc Information Technology","Learn about databases, IT services and web applications.","IT support analyst, Application developer, Database support analyst","Build a searchable inventory of a school library.","screen",1],
  ["stats","B.Sc Statistics","Explore probability, surveys and statistical computing.","Statistical assistant, Data analyst, Research analyst","Run an anonymous classroom poll and plot the results.","chart",3]
]);
addCourse("lifemajors","Biology & chemistry degrees","3–4 years","Compare biotechnology, microbiology, biochemistry and nutrition majors.","flask",5,["ugc"],[
  ["biotech","B.Sc Biotechnology","Study the science behind biological products and analytical tools.","Biotech trainee, Quality documentation assistant, Research assistant","Compare the lab facilities and postgraduate options of two programmes."],
  ["micro","B.Sc Microbiology","Study microorganisms, public health and laboratory quality.","Quality control trainee, Laboratory assistant, Research associate","Compare the job descriptions of three quality-control trainee roles.","flask",1],
  ["bchem","B.Sc Biochemistry","Learn about molecules and the chemistry of life.","Laboratory assistant, Biochemistry trainee, Scientific writer","Make an illustrated study guide for a textbook chapter.","book",4],
  ["nutrition","B.Sc Nutrition & Dietetics","Explore food science, nutrition and supervised practice.","Nutrition programme assistant, Food quality trainee, Dietitian","Compare supervised practice and registration requirements for dietetics.","leaf",3],
  ["chem","B.Sc Chemistry","Explore analytical, physical and organic chemistry.","Chemistry lab assistant, Quality control trainee, Research associate","Chart the subjects taught in each semester and find a related internship.","flask",2]
]);
addCourse("social","Social sciences & community","3–4 years","Explore people, communities, mental health research and public systems.","people",4,["ugc"],[
  ["psych","BA / B.Sc Psychology","Learn about behaviour, research and human development.","Research assistant, HR trainee, Community programme assistant","Ask a faculty member about further regulated training for clinical psychology. A bachelor’s alone is insufficient."],
  ["bsw","Social Work · BSW","Study community projects and social services.","Community outreach assistant, NGO project associate, Social work trainee","Volunteer through a school-approved service programme and reflect on what you learned.","people",1],
  ["pol","BA Political Science","Study government, public administration and political systems.","Policy research assistant, Programme coordinator, Legislative research assistant","Write a short summary of a local public policy using official sources.","campus",3],
  ["englit","BA English","Read literature and build strong writing and editing skills.","Editorial assistant, Content writer, Publishing assistant","Edit an article for a school magazine and keep before and after versions.","book",0]
]);
addCourse("mediaarts","Media & creative degrees","3–4 years","Compare journalism, fine art, animation and visual storytelling.","pen",4,["ugc"],[
  ["bjmc","Journalism · BJMC","Report, research and edit stories across media.","Trainee reporter, Video producer, Copy editor","Interview a teacher with permission and fact-check your story."],
  ["anim","Animation & VFX","Learn storyboards, animation and digital production.","Junior animator, 3D modeller, Compositing artist","Make a short original animation and present the storyboard alongside it.","screen",0],
  ["bfa","Fine Arts · BFA","Build a studio practice in visual arts.","Illustrator, Studio assistant, Visual designer","Create a portfolio of five original works with short process notes.","pen",3]
]);
addCourse("education","Teaching · Integrated B.Ed","4 years","Explore the four-year ITEP route at participating institutions through NCET.","book",0,["ncet"],[
  ["baed","BA B.Ed","Prepare to teach humanities or language subjects.","Teaching assistant, Humanities teacher, Curriculum associate","Plan a ten-minute lesson and explain it to another student."],
  ["bsced","B.Sc B.Ed","Prepare to teach science or mathematics.","Teaching assistant, Science teacher, Maths teacher","Design a classroom activity that explains a science concept.","atom",1],
  ["bcomed","B.Com B.Ed","Prepare for teaching commerce where this combination is offered.","Teaching assistant, Commerce teacher, Learning content associate","Explain a mock balance sheet using a student club budget.","chart",2]
]);
addCourse("finance","Finance & management","3–4 years","Look at banking, logistics, commerce and management degrees.","case",3,["ugc"],[
  ["bank","Banking & insurance","Compare B.Com and BBA specialisations in financial services.","Banking operations trainee, Insurance operations associate, Credit analyst","Compare the entry criteria for three bank and insurance vacancies."],
  ["supply","BBA Logistics","Learn inventory planning, procurement and supply chains.","Logistics coordinator, Procurement trainee, Supply chain analyst","Plan the stock and transport needs for a school sports day.","case",0],
  ["fintech","B.Com Computer Applications","Combine commerce with spreadsheets, databases and accounting software.","Accounts assistant, Finance systems trainee, Operations analyst","Build a digital expense tracker with a monthly summary.","screen",1],
  ["tour","BBA Travel & Tourism","Learn how destinations, bookings and guest services work.","Travel coordinator, Tourism operations associate, Guest services trainee","Make a three-day local itinerary with a realistic travel budget.","pin",2]
]);
addCourse("defence","Defence · NDA","Multi-stage selection","Explore officer training through UPSC’s NDA & NA examination after Class 12.","shield",2,["nda"],[
  ["army","Army wing","Explore the Army wing after a recognised Class 12 qualification.","Army officer cadet, Commissioned Army officer","Compare the latest age window, eligibility and service commitments with a parent or teacher."],
  ["air","Air Force wing","Physics, Chemistry and Maths are required for this route.","Air Force officer cadet, Commissioned Air Force officer","Read the official role-specific selection requirements. Preference alone does not guarantee flying duties.","compass",0],
  ["navy","Naval wing","Physics, Chemistry and Maths are required for this route.","Naval officer cadet, Commissioned Naval officer","Compare training commitments and current eligibility for the Naval wing.","compass",1]
],"Which service interests you?");
fields.mpc.children=["engineering","architecture","digital","computing","science","lifemajors","pharma","pharmd","design","education","defence","business","economics","finance","law","hotel","mediaarts","social"];
fields.bipc.children=["medicine","allied","nurse","pharma","pharmd","agriculture","animal","bio","lifemajors","education","design","business","hotel","law","social","mediaarts","defence"];
fields.pcmb.children=[...new Set([...fields.mpc.children,...fields.bipc.children])];
for(const id of ["mec","cec","arts"]){
  fields[id].children=[...new Set([...fields[id].children,"finance","education","social","mediaarts","hotel","humanities","defence","law","design","accounting"])];
}
fields.mec.children.push("digital");
fields.oarts.children.push("social","mediaarts");
fields.obusiness.children.push("finance");
fields.omath.children.push("digital","architecture");
fields.it.children.push("digital");
fields.tourism.children.push("finance");
fields.media.children.push("mediaarts");
fields.retail.children.push("finance","accounting");
// Filter known subject restrictions before showing a specialisation.
function permitted(ids,keys){
  if(ids.length!==3)return keys;
  const [,f,c]=ids;
  const pcm=["mpc","pcmb"].includes(f), science=pcm||f==="bipc";
  if(c==="defence"&&!pcm)return keys.filter(k=>k==="army");
  if(c==="education")return keys.filter(k=>science?k!=="bcomed":["mec","cec"].includes(f)?k!=="bsced":k==="baed");
  if(c==="lifemajors"&&f==="mpc")return keys.filter(k=>["biotech","chem"].includes(k));
  if(c==="animal"&&f==="bipc")return keys.filter(k=>k!=="dairy");
  return keys;
}
const careerSets={
  doctor:"Registered MBBS doctor, Public health programme associate, Specialist doctor",
  dentist:"Registered dentist, Dental research assistant, Specialist dentist",
  hospital:"Staff nurse, Critical care nurse, Nursing educator",
  community:"Community health nurse, School nurse, Public health coordinator",
  pharmacist:"Registered pharmacist, Hospital pharmacist, Pharmacy operations associate",
  quality:"Pharma quality trainee, Regulatory affairs associate, Manufacturing quality analyst",
  life:"Life sciences lab assistant, Research assistant, Scientific writer",
  environment:"Environmental field assistant, Sustainability analyst, GIS assistant",
  data:"Data analyst, Business intelligence analyst, Data engineer",
  developer:"Software developer, Front-end developer, QA engineer, Mobile app developer, Cloud engineer",
  physics:"Lab assistant, Instrumentation trainee, Physics researcher",
  ca:"Audit associate, Tax consultant, Chartered accountant, Financial analyst",
  bcom:"Accounts assistant, Tax assistant, Banking operations trainee",
  marketing:"Marketing associate, Content strategist, Market research analyst",
  operations:"Operations coordinator, Inventory planner, Supply chain analyst",
  policy:"Policy research assistant, Programme associate, Social research analyst",
  advocate:"Junior advocate, Legal researcher, Litigation associate",
  corporate:"Legal associate, Contracts analyst, Compliance analyst",
  journal:"Trainee reporter, Copy editor, Digital producer",
  ux:"Junior UI/UX designer, User researcher, Interaction designer",
  visual:"Visual designer, Illustrator, Motion designer",
  frontdesk:"Front desk associate, Reservations executive, Guest relations executive",
  events:"Events assistant, Banquet coordinator, Venue coordinator",
  computer0:"Software developer, QA engineer, Front-end developer, Data analyst",
  computer1:"IT support technician, Desktop support associate, Network technician",
  mechanical0:"CAD technician, Design trainee, Manufacturing technician",
  mechanical1:"Production trainee, Maintenance technician, Quality inspector",
  civil0:"Site supervisor trainee, Estimation assistant, Materials testing technician",
  civil1:"CAD drafter, Survey assistant, Mapping technician",
  electrical0:"Electrical technician, Power maintenance trainee, Solar installation technician",
  electrical1:"Automation technician, Controls trainee, Panel testing technician",
  electronics0:"Electronics test trainee, Embedded technician, Hardware assistant",
  electronics1:"Telecom technician, Network technician, Field support associate",
  wire0:"Electrician trainee, Building maintenance assistant, Solar installation assistant",
  wire1:"Industrial electrician trainee, Motor service assistant, Panel wiring technician",
  fitter0:"Fitter trainee, Assembly technician, Quality inspection assistant",
  fitter1:"Maintenance fitter trainee, Workshop technician, Machine service assistant",
  copa0:"Computer operator, Office assistant, Data entry operator",
  copa1:"Web content assistant, Website support trainee, Junior web designer",
  em0:"Service technician trainee, Electronics repair assistant, Field service assistant",
  em1:"Assembly technician, Electronics test assistant, Quality inspection assistant",
  ...newCareers
};
// The first suggestion is an accessible starting goal, never a promise of pay.
const roleDetails={
  "Software developer":["You enjoy solving problems and building useful tools. This is our broadest starting role for CSE because coding, debugging and testing transfer to many teams.","Python or Java, data structures, SQL, Git","Build a timetable app that saves classes, catches clashes and includes tests."],
  "Data analyst":["You like finding patterns in tables and explaining what numbers mean.","Spreadsheets, SQL, basic statistics, charts","Use public district data to compare school enrolment across years. Write down three findings."],
  "QA engineer":["You enjoy spotting mistakes and explaining how to reproduce them.","Test cases, clear bug reports, browser testing","Test a demo shopping cart. Write five cases and explain the expected result."],
  "Front-end developer":["You enjoy design and want to build the screens people use.","HTML, CSS, JavaScript, accessibility","Build a responsive school noticeboard and check it with a keyboard and a phone."],
  "AI/ML engineer":["You enjoy maths, coding and experiments. This usually needs deeper project experience than a first analytics role.","Python, statistics, linear algebra, model evaluation","Train a small prediction model on a public dataset. Compare it with a simple baseline."],
  "Cloud engineer":["You like keeping online services reliable. Cloud support can be an earlier entry point.","Linux basics, networking, deployment and monitoring","Run a local website and document how to restore it from a backup."],
  "Security analyst":["You like protecting information and spotting unusual events. A support internship can build useful experience.","Networking, secure configuration, log review","Create a privacy and account-safety checklist for a school club."],
  "Mobile app developer":["You enjoy designing phone apps and improving them from feedback.","Kotlin or Flutter, mobile layouts, testing","Build an offline homework reminder and test it with three classmates."],
  "Data engineer":["You like organising data so other people can use it reliably.","SQL, Python, data validation","Combine three public CSV files into a clean table and flag missing rows."],
  "Registered MBBS doctor":["You want to work directly with patients. Finish MBBS, internship and current registration requirements before independent practice.","Clinical rotations, communication, case documentation","Speak to a doctor about internship duties and make a list of the training stages."],
  "Specialist doctor":["You want to focus on one field. This is a later goal after MBBS, internship and the relevant postgraduate selection and training.","Clinical foundations, supervised practice, postgraduate study","Compare two recognised MD or MS specialties and their admission notices."],
  "Registered dentist":["You enjoy precise hands-on work and patient communication. Complete BDS, internship and registration first.","Supervised dental training, patient communication, documentation","Ask a dentist to explain a typical day and the training required."],
  "Specialist dentist":["You want to focus on one dental specialty. This usually needs additional recognised postgraduate training such as MDS.","Dental foundations, internship, postgraduate study","Compare the learning goals of two MDS specialities."],
  "Staff nurse":["You like teamwork and regular patient contact. Meet nursing registration requirements first.","Supervised placements, communication, record keeping","Talk to a nurse about rotations and make a checklist of placement questions."],
  "Junior advocate":["You enjoy reading, debate and presenting evidence. Meet current enrolment and practice requirements first.","Legal research, case summaries, speaking","Prepare arguments for both sides of a school mock trial."],
  "Registered architect":["You enjoy designing spaces. Use the protected title only after completing the applicable Council of Architecture registration.","Design studio, building drawings, professional practice","Sketch the same room from two different viewpoints."],
  "Embedded engineer":["You enjoy connecting software with devices, sensors and control systems.","C, digital logic, microcontrollers","Simulate a sensor display and document the test results."],
  "Mechanical design trainee":["You like understanding how parts fit and move together.","CAD, engineering drawing, tolerances","Make a dimensioned model of a small everyday object."],
  "Site engineer":["You like planning and seeing structures take shape. Seek supervised site experience.","Surveying, drawings, cost estimation","Make a scale drawing of a room and estimate flooring quantities."],
  "Electrical design trainee":["You enjoy circuits and power diagrams. Practise in a supervised lab.","Circuit simulation, technical drawing, electrical safety","Use a simulator to compare two low-voltage classroom circuit designs."]
};
const branchProjects={
  "Computer Science":"Build a small program and test it with classmates.",
  "Information Technology":"Create a helpdesk app with a searchable issue log.",
  "AI & Data Science":"Analyse a public dataset and explain your findings.",
  "Electronics":"Simulate a basic sensor and record readings.",
  "Electrical":"Make a chart of labelled power ratings for classroom equipment.",
  "Mechanical":"Make a CAD model of a reusable bottle cap.",
  "Civil":"Draw a scaled plan and prepare a simple cost estimate.",
  "Chemical":"Map a water treatment process using a textbook.",
  "Aerospace":"Compare flight distances of three paper glider designs.",
  "Biotechnology":"Explain a publicly available life sciences dataset with a chart.",
  "Automobile":"Create a comparison chart of vehicle subsystems.",
  "Robotics & Mechatronics":"Simulate an automated sorting system and show its decisions.",
  "Instrumentation":"Graph sample sensor readings and highlight inconsistent values.",
  "Mining":"Use a public map to explain the layout of a mine and its safety zones.",
  "Food Technology":"Compare how different packaging protects the same food.",
  "Metallurgy":"Compare the properties of three alloys using published data.",
  "Environmental Engineering":"Map sources of waste in a school and propose a reduction plan.",
  "Agricultural Engineering":"Compare irrigation layouts for a sample field."
};
function jobProfile(name,p){
  if(roleDetails[name]){
    const [fit,skills,project]=roleDetails[name];
    return {fit:name==="Software developer"&&p.branch!=="Computer Science"?fit.split(". ")[0]+".":fit,skills,project};
  }
  const skills=p.branch?branches[p.branch][1]:p.g.desc;
  const short=name.toLowerCase();
  const pairs=[
    [/officer cadet|commissioned/,"You want a service career and can commit to selection, training and service rules."],
    [/nurse|therapist|medicine|pharmacist|doctor|practitioner|optometrist|dietitian|veterinar/,"You like working with people in a care setting. Check the exact qualification, internship and registration required."],
    [/teacher|educator/,"You enjoy explaining ideas to groups. Check teacher eligibility tests, subject and recruitment requirements."],
    [/research|scientist/,"You enjoy asking questions and comparing evidence. Advanced research posts may require postgraduate study."],
    [/technician|electrician|technologist|fitter|assembly/,"You prefer practical work and careful measurements. Begin with supervised tasks and meet any licence rules."],
    [/developer|designer|illustrator|animator|model|artis|cad |drafter/,"You like creating things and improving them after feedback. Build a portfolio of small original projects."],
    [/analyst|audit|accounts|data|estimation|credit|tax |planner/,"You enjoy checking facts and interpreting numbers. Practise explaining your findings clearly."],
    [/writer|reporter|editor|content|producer/,"You like turning ideas into clear stories. Keep a portfolio of published or practice work."],
    [/quality|testing|test |compliance/,"You like finding errors, checking standards and documenting what needs to change."],
    [/coordinator|operations|supervisor|assistant|associate/,"You enjoy organising tasks, keeping records and helping a team work together."],
    [/engineering|engineer/,"You enjoy solving technical problems. Look for supervised projects and internships in this field."],
    [/advocate|lawyer|legal/,"You enjoy analysing arguments, reading cases and writing clearly."]
  ];
  const fit=pairs.find(([pattern])=>pattern.test(short))?.[1]||"You want to use your course skills at work. Compare entry requirements in three real job descriptions.";
  return {fit,skills,project:p.branch?branchProjects[p.branch]:p.g.project};
}
enumerate();
const normalise=s=>s.toLowerCase().replace(/\./g,"").split(/[^\p{L}\p{N}\p{M}]+/u).filter(Boolean);
const searchIndex=new Map();
