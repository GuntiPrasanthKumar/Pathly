// Pathly's guide covers common routes in India. State-specific examples are labelled.
const sources = {
  board: ["CBSE academic curriculum","https://cbseacademic.nic.in/"],
  ap: ["Andhra Pradesh entrance exams","https://cets.apsche.ap.gov.in/"],
  poly: ["AP POLYCET counselling","https://polycetap.nic.in/"],
  rgukt: ["RGUKT Andhra Pradesh","https://www.rgukt.in/"],
  dgt: ["DGT trade directory","https://dgt.gov.in/en/cts-details"],
  skill: ["CBSE skill subjects","https://cbseacademic.nic.in/skill-education-curriculum.html"],
  jee: ["JEE Main","https://jeemain.nta.nic.in/"],
  adv: ["JEE Advanced eligibility","https://jeeadv.ac.in/eligibility.html"],
  josaa: ["JoSAA counselling","https://josaa.nic.in/"],
  aicte: ["AICTE","https://www.aicte-india.org/"],
  neet: ["NEET UG","https://neet.nta.nic.in/"],
  mcc: ["Medical counselling","https://mcc.nic.in/ug-medical-counselling/"],
  nmc: ["National Medical Commission","https://www.nmc.org.in/"],
  inc: ["Indian Nursing Council","https://www.indiannursingcouncil.org/eligibility-criteria"],
  pci: ["Pharmacy Council of India","https://pci.gov.in/"],
  cuet: ["CUET UG","https://cuet.nta.nic.in/"],
  ugc: ["University Grants Commission","https://www.ugc.gov.in/"],
  icai: ["Institute of Chartered Accountants","https://www.icai.org/"],
  clat: ["CLAT","https://consortiumofnlus.ac.in/"],
  bci: ["Bar Council of India","https://www.barcouncilofindia.org/"],
  nid: ["NID design admissions","https://admissions.nid.edu/"],
  apprenticeship: ["Apprenticeship India","https://www.apprenticeshipindia.gov.in/"],
  nats: ["National Apprenticeship Training","https://nats.education.gov.in/"],
  ncs: ["National Career Service","https://www.ncs.gov.in/"],
  hotel: ["Hotel management council","https://nchm.gov.in/"],
  nios: ["National Institute of Open Schooling","https://www.nios.ac.in/"]
};
const roots = {
  inter: {
    title:"Intermediate", tag:"Class 11 & 12", time:"2 years", art:"inter", tone:0,
    desc:"Study a stream like Science, Commerce or Arts in Classes 11 and 12.",
    action:"Apply to a recognised school or junior college after Class 10. Ask which subjects, languages and practical classes come with your group.",
    refs:["board"], label:"stream", question:"Which stream interests you?",
    tip:"Group names vary by board. Match the subjects to the courses you want to keep open.",
    children:["mpc","bipc","mec","cec","arts","pcmb"]
  },
  diploma: {
    title:"Polytechnic Diploma", tag:"Technical diploma", time:"3 years", art:"diploma", tone:1,
    desc:"Learn engineering through practical labs, workshops and projects.",
    action:"Check Class 10 subject and marks rules with your state technical board. Apply through its merit list or entrance test, such as AP POLYCET, then complete counselling.",
    refs:["poly","aicte"], label:"branch", question:"Which branch interests you?",
    tip:"Compare the labs, projects and industries each branch connects you with.",
    children:["computer","mechanical","civil","electrical","electronics"]
  },
  iti: {
    title:"ITI", tag:"Trade training", time:"1–2 years", art:"iti", tone:3,
    desc:"Train for a skilled trade like electrician, fitter or computer operator.",
    action:"Find an affiliated Industrial Training Institute (ITI). Check the trade’s minimum age, school subjects and duration, then apply through your state ITI process.",
    refs:["dgt"], label:"trade", question:"Which trade would you enjoy?",
    tip:"Industrial Training Institutes teach specific trades through supervised practice.",
    children:["wire","fitter","copa","em"]
  },
  voc: {
    title:"Vocational Courses", tag:"Skill subjects", time:"2 years", art:"voc", tone:2,
    desc:"Build job skills in areas like IT, design or tourism alongside Class 12.",
    action:"Ask schools which skill subjects they offer in Classes 11 and 12. Choose a recognised senior secondary programme and confirm the complete subject list.",
    refs:["skill"], label:"skill", question:"Which skill do you want to build?",
    tip:"These paths combine Classes 11 and 12 with practical training in a specific field.",
    children:["it","tourism","media","retail"]
  },
  integrated: {
    title:"Integrated B.Tech", tag:"RGUKT Andhra Pradesh", time:"6 years", icon:"campus", tone:0,
    desc:"At RGUKT Andhra Pradesh, two pre-university years lead into four years of engineering.",
    action:"After Class 10, check the current RGUKT-AP notification for age, residence, school, merit and selection rules. Apply in the SSC admission cycle. This is a residential programme.",
    refs:["rgukt"], label:"interest", question:"Which branch would you aim for?",
    tip:"You apply to the integrated programme first. Your branch later depends on allocation rules and available seats.",
    children:["intcs","intmech","intcivil"]
  },
  open: {
    title:"Open Schooling", tag:"NIOS", time:"2+ years", icon:"book", tone:1,
    desc:"Study at your own pace with a recognised senior secondary qualification through NIOS.",
    action:"Check NIOS Senior Secondary admission after Class 10. Plan the required subjects and languages, practical sessions and the two-year gap rule for certification.",
    refs:["nios"], label:"interest", question:"Which subject mix suits you?",
    tip:"Use these as interest groups. Check NIOS subject combinations and the eligibility rules of each target college.",
    children:["omath","obusiness","oarts"]
  }
};
const fields = {};
function field(id,title,desc,action,children,icon,tone,time) {
  fields[id] = {title,desc,action,children,icon,tone,time,art:icon?null:id};
}
field("mpc","MPC · Maths","Mathematics, Physics and Chemistry. Also called PCM.","Practise algebra, graphs and mechanics. Use practical classes to connect formulas to experiments. Keep English and other required subjects in your timetable.",["engineering","science","computing","design","business","law"],null,0);
field("bipc","BiPC · Biology","Biology, Physics and Chemistry. Also called PCB.","Include English and the required practicals. Build a habit of revising diagrams, chemical reactions and physics problems every week.",["medicine","nurse","pharma","bio","design"],null,1);
field("mec","MEC · Commerce","Mathematics, Economics and Commerce.","Practise accounting entries, percentages and graphs. Use a simple spreadsheet to explain a household or school budget.",["accounting","business","economics","computing","law"],null,2);
field("cec","CEC · Commerce","Civics, Economics and Commerce.","Try a mock debate and a bookkeeping exercise. Check maths requirements before shortlisting college courses.",["law","accounting","business","humanities","design"],null,3);
field("arts","Arts & Humanities","History, languages, political science and other social sciences.","Pick an available subject combination. Practise reading, essays, research and presenting both sides of a topic.",["humanities","law","design","business","hotel"],null,4);
field("pcmb","PCMB · Both sciences","Physics, Chemistry, Mathematics and Biology.","Confirm your school offers all four subjects plus English and practicals. Plan time for both maths problems and biology revision before choosing this heavier workload.",["engineering","medicine","science","bio","pharma","nurse"],null,5);
field("omath","Maths & science","Explore mathematics, physics and computing.","Check subject groups, practical centres and the languages your degree requires before registering. Make a weekly study schedule.",["science","computing"],"atom",0);
field("obusiness","Business studies","Explore accountancy, economics and business.","Confirm available combinations and college maths requirements. Practise bookkeeping with sample invoices.",["accounting","business"],"chart",1);
field("oarts","Humanities","Explore history, politics and languages.","Read course eligibility first. Choose your languages, check exam group clashes and make an essay portfolio.",["humanities","design"],"book",3);
const courses = {}, targets = {};
function course(id,title,time,desc,action,icon,tone,refs,children,ask="Pick a career focus") {
  courses[id]={title,time,desc,action,icon,tone,refs,children,ask};
}
function goal(id,title,desc,action,project,backup,icon,tone,refs=[],time=""){
  targets[id]={title,desc,action,project,backup,icon,tone,refs,time};
}
const university = "Check the exact Class 12 subjects and marks the college accepts. Apply through its entrance test, CUET UG where required, or the college merit process.";
course("engineering","Engineering · B.Tech","Usually 4 years","Design software, machines, electronics or infrastructure. Explore IITs, NITs and other colleges.","In Class 11, build strong basics in Physics, Chemistry and Maths. In Class 12, track exam applications alongside board revision. Compare branch options, fees, labs and accreditation.","gear",0,[],["iit","nit","state","private"],"Choose an engineering route");
goal("iit","IITs · JEE Advanced","Aim for an Indian Institute of Technology through JEE Main and Advanced.","Take JEE Main Paper 1. If eligible, register separately for JEE Advanced. Meet Class 12 and rank criteria, then submit IIT and branch choices through JoSAA, the joint seat allocation process. Confirm your seat and report as instructed.","Start with chapter problems, then try timed papers. Keep a record of mistakes and revise them every Sunday.","Use your JEE Main rank for eligible NIT or IIIT options and apply for state counselling as well.","campus",0,["jee","adv","josaa"]);
goal("nit","NITs & IIITs","Use JEE Main for participating NITs, IIITs and other funded institutes.","Sit JEE Main Paper 1. Check Class 12 and institute eligibility, then fill branch and institute choices in JoSAA. Track allotments, document verification and payment deadlines.","Take a previous JEE Main paper in sections and build a weekly practice schedule from weak topics.","Compare state engineering colleges and their separate application deadlines.","campus",2,["jee","josaa"]);
goal("state","State engineering colleges","Explore your state entrance test or merit process, such as AP EAPCET.","Check local status and subject rules. Apply for your state test or merit list, register for counselling and rank college–branch pairs. Follow seat confirmation instructions.","Match your board chapters to the state exam syllabus and practise one past paper each month.","Check JEE Main and university-specific admission routes before their deadlines.","pin",1,["ap","aicte"]);
goal("private","University admissions","Consider universities using their own test, JEE Main or Class 12 merit.","Confirm the university and programme are recognised. Compare the accepted exams, scholarship conditions and total four-year costs before applying directly.","Create a table of three universities with dates, branch options, fees, labs and official application links.","Include a state college application so you can compare offers.","book",3,["ugc","aicte"]);
course("medicine","Medicine & Dentistry","5–5½ years","Study for an MBBS or BDS degree and work with patients.","In Class 11, build a base in Physics, Chemistry and Biology. Include English and required practicals. In Class 12, check age, subjects and qualifying marks. Apply for and qualify in NEET UG, the national undergraduate entrance test.","pulse",1,["neet","mcc"],["doctor","dentist"],"Choose a clinical degree");
goal("doctor","Doctor · MBBS","Study human health and clinical care, followed by a compulsory internship.","Register for Medical Counselling Committee (MCC) or state counselling, or both, for the seats you qualify for. After allotment, complete the MBBS curriculum, rotating internship and applicable registration or licensing requirements before practice.","Make a biology revision chart and attempt weekly questions in all three NEET subjects. Speak with a doctor about training and work hours.","Compare nursing, pharmacy and life sciences. Each has different admissions and professional roles.","pulse",1,["nmc"],"About 5½ years incl. internship");
goal("dentist","Dentist · BDS","Focus on oral health, dental science and supervised clinical training.","Register for the relevant MCC or state counselling. Choose a recognised BDS college, complete the academic programme and compulsory internship, then meet dental registration rules.","Build a NEET revision schedule and interview a dentist about precision work and patient communication.","Explore other health degrees with their own entrance and registration rules.","shield",2,[],"Usually 5 years incl. internship");
course("nurse","B.Sc Nursing","4 years","Learn to care for patients in hospitals and communities.","Check PCB, English, minimum marks and age. Apply for the required nursing entrance and counselling. Verify college recognition, finish clinical placements and register with the relevant nursing council.","pulse",4,["inc"],["hospital","community"]);
goal("hospital","Hospital nursing","Work with patients as part of a hospital care team.","Use supervised rotations to practise documentation and communication. After registration, compare entry-level nursing roles and future specialist training.","Interview a nurse about shift patterns and write a reflection on teamwork and patient privacy.","Consider community health placements to explore work beyond a hospital.","pulse",4);
goal("community","Community nursing","Support families through outreach and public health services.","Seek supervised community placements, build health education skills and check registered nurse vacancies and local recruitment rules.","Design a sample awareness poster using public health department materials and ask a teacher for feedback.","Compare hospital nursing and further study in public health.","people",1);
course("pharma","Pharmacy · B.Pharm","4 years","Learn how medicines are developed, produced and supplied.","Check subject and English requirements and the state or college entrance route. Choose a Pharmacy Council of India approved programme and complete the required practical training.","flask",0,["pci"],["pharmacist","quality"]);
goal("pharmacist","Registered pharmacist","Support safe dispensing in a hospital or community pharmacy.","Meet State Pharmacy Council registration rules before professional practice. Compare supervised trainee positions and hospital pharmacy openings.","Talk to a registered pharmacist about stock systems and prepare a sample inventory spreadsheet.","Explore manufacturing and quality assurance training.","shield",0);
goal("quality","Pharma quality associate","Check production records and laboratory quality systems.","Look for industry placements and learn documentation and manufacturing quality standards. Apply for trainee quality assurance roles.","Create a mock batch-record checklist with a teacher and practise spreadsheet audits.","Consider postgraduate study in pharmaceutical sciences.","flask",1);
course("science","Physical Sciences · B.Sc","3–4 years","Explore maths, physics, data and research.",university+" Ask about lab time and research projects.","atom",2,["cuet","ugc"],["data","physics"]);
course("computing","Computer Applications · BCA","3–4 years","Build applications and learn programming, databases and networks.",university+" Some programmes require Maths or Computer Science.","code",1,["cuet","ugc"],["developer","data"]);
course("bio","Life Sciences · B.Sc","3–4 years","Explore biology, biotechnology or environmental science.",university+" Compare lab facilities and fieldwork opportunities.","leaf",5,["cuet","ugc"],["life","environment"]);
goal("life","Life sciences research","Study living systems and how scientists collect evidence.","Choose a relevant major and seek a supervised research internship. Many research careers require an M.Sc and later a PhD.","Compare two published ecology studies and make a chart showing their findings and limitations.","Look into scientific writing and laboratory support roles with the right qualifications.","flask",1);
goal("environment","Environmental science","Study habitats, pollution and conservation.","Take ecology and statistics courses, keep a fieldwork portfolio and look for analyst or conservation internships. Check postgraduate requirements.","Map trees on the school campus and present a short biodiversity report.","Compare sustainability reporting or further study in ecology.","leaf",2);
goal("data","Data analyst","Turn numbers into evidence for decisions.","Study statistics, spreadsheets, SQL and Python. Build projects that explain results clearly, then look for analyst internships.","Pick a public dataset and make one chart that answers a question about your district.","Consider a statistics or data science postgraduate programme if eligible.","chart",1);
goal("developer","Software developer","Build websites, apps or tools that solve problems.","Study programming, databases and testing. Keep a portfolio and apply for development internships or junior roles.","Build a study timetable app and ask classmates to test it.","Consider MCA programmes after checking their maths and degree requirements.","code",0);
goal("physics","Physics & research","Study matter, energy and the maths behind them.","Take lab and maths courses, work with a faculty mentor and prepare for M.Sc admissions. Independent research usually needs a PhD.","Track a pendulum’s motion in a school lab and plot how its period changes with length.","Compare applied physics, scientific instrumentation and data roles.","atom",2);
course("accounting","Accounting & Finance","Varies by route","Choose a commerce degree or professional accountancy training.","Build a foundation in accounting, business maths and economics. Compare a college timetable with the independent exam preparation required for CA.","chart",3,[],["ca","bcom"],"Choose a qualification");
goal("ca","Chartered Accountant · CA","Train in accounts, audit and taxation through ICAI.","Follow ICAI’s Foundation route. Check registration and Class 12 timing, pass Foundation and Intermediate, complete required courses, practical training and Final, then apply for membership.","Try sample Foundation questions and prepare a small set of accounts for a fictional shop.","Consider B.Com alongside or before professional studies, subject to attendance and ICAI rules.","chart",3,["icai"],"Exam-based timeline");
goal("bcom","Commerce · B.Com","Build a base in accounting, taxation and business finance.",university+" Study financial statements and complete an accounts internship before applying for junior roles.","Prepare a monthly profit and loss statement for an imaginary business.","Check eligibility for CA, postgraduate commerce or management programmes.","book",1,["cuet","ugc"],"3–4 years");
course("business","Business · BBA","3–4 years","Learn how companies manage teams, money and customers.",university+" Compare internships and project-based courses.","case",0,["cuet","ugc"],["marketing","operations"]);
course("economics","Economics · BA / B.Sc","3–4 years","Use maths and data to understand markets and public policy.",university+" Confirm compulsory maths subjects for the course.","chart",2,["cuet","ugc"],["data","policy"]);
goal("marketing","Marketing","Understand customers and experiment with campaigns.","Learn audience research, writing and campaign analysis. Get experience through student clubs and marketing internships.","Create two posters for a school event and ask classmates which message they remember.","Explore customer research or sales internships.","people",4);
goal("operations","Business operations","Plan how a team delivers a product or service.","Build spreadsheet, coordination and inventory skills. Seek operations internships and entry roles in logistics or administration.","Map out supplies, costs and dates for a school exhibition.","Explore supply chain or management courses after graduation.","case",2);
goal("policy","Policy research","Use social and economic evidence to study public problems.","Study research methods and statistics. Apply for research internships and check whether target roles require a master’s degree.","Compare district education statistics and write a one-page recommendation with sources.","Consider data analysis or postgraduate economics.","book",1);
course("law","Integrated Law","5 years","Study law alongside arts or business subjects.","Check 10+2 marks rules and entrance dates. CLAT UG covers participating National Law Universities. Other colleges may use separate tests or merit. Verify Bar Council recognition.","scale",3,["clat","bci"],["advocate","corporate"]);
goal("advocate","Legal practice","Prepare for courtroom work and client advocacy.","Complete a recognised integrated law degree and seek court internships. Check current State Bar Council enrolment, All India Bar Examination and practice requirements.","Read a public judgment summary and prepare arguments for both sides of a mock case.","Compare legal research and compliance roles.","scale",3);
goal("corporate","Corporate law","Focus on contracts, regulations and business transactions.","Choose relevant electives and internships in legal teams. Meet applicable enrolment and practice rules for advocate work.","Summarise a sample agreement and mark where each party’s duties appear.","Look at compliance and legal operations roles.","case",2);
course("humanities","Humanities · BA","3–4 years","Explore society, history, communication and public issues.",university+" Compare majors and opportunities for writing or fieldwork.","book",4,["cuet","ugc"],["journal","policy"]);
goal("journal","Journalism","Research events, interview people and explain stories.","Join student media and learn research, fact-checking and editing. Build a portfolio and apply for reporting internships.","Interview a teacher with permission and write a short, fact-checked school news story.","Consider communications or publishing internships.","pen",4);
course("design","Design · B.Des","Usually 4 years","Mix creativity and problem-solving in visual or product design.","Check each institute’s eligibility, tests and portfolio rules. NID uses its Design Aptitude Test. Keep dated sketches that show how your ideas develop.","pen",4,["nid"],["ux","visual"]);
goal("ux","UI/UX designer","Design useful apps and digital experiences.","Learn user research, accessibility and prototyping. Explain your process in case studies and apply for design internships.","Sketch a simpler school timetable screen. Test it with classmates and improve one confusing step.","Explore visual design, product design or front-end development.","screen",0);
goal("visual","Visual designer","Use typography, colour and illustration to tell stories.","Build a portfolio across posters, identities and digital layouts. Get feedback and seek studio or in-house internships.","Design a poster and a mobile invitation for the same event using a consistent visual style.","Explore illustration or motion design with a focused portfolio.","pen",4);
course("hotel","Hotel Management","Typically 3 years","Study hospitality, guest service and hotel operations.","Check English and Class 12 requirements. Look at NCHM JEE for participating B.Sc Hospitality and Hotel Administration courses, or the institute’s own process.","case",3,["hotel"],["frontdesk","events"]);
goal("frontdesk","Guest services","Help travellers and coordinate hotel services.","Use industry training to learn reservations and guest communication. Apply for front-office trainee positions.","Write a sample guest welcome email and build a mock booking calendar.","Explore travel support or customer service roles.","people",2);
goal("events","Event operations","Organise venues, schedules and guest experiences.","Get supervised event experience, track costs and seek coordinator internships with hotels or event teams.","Plan a class exhibition with a timetable, supplier checklist and simple budget.","Consider hospitality operations or venue management.","pin",3);
const disciplines = [
  ["computer","Computer Engineering","Programming, networking and computer hardware.","Build a small app and document how you tested it. Learn basic troubleshooting and networking.","code",0,
    ["Software development","Write and test tools for users.","Learn programming fundamentals and databases. Contribute to a small team project and keep examples of your code.","Build a class attendance tracker with fictional records."],
    ["IT support","Help people use devices and networks.","Learn to document problems, manage equipment and explain fixes. Look for supervised helpdesk experience.","Make a short troubleshooting guide for a school computer lab."]],
  ["mechanical","Mechanical Engineering","Machines, materials, manufacturing and CAD.","Learn technical drawing, measurement and CAD. Keep records of workshop projects and feedback.","gear",3,
    ["Mechanical design","Draw and improve mechanical parts.","Learn CAD, tolerances and materials. Collect dimensioned drawings and get feedback from a workshop mentor.","Model an everyday object in CAD and label each dimension."],
    ["Production & maintenance","Help keep workshop equipment working.","Study process planning and preventive maintenance. Document supervised workshop rotations and quality checks.","Create a sample maintenance log for a classroom tool."]],
  ["civil","Civil Engineering","Buildings, construction materials and surveying.","Practise site measurement, technical drawing and estimation through supervised projects.","campus",2,
    ["Construction planning","Help organise a construction project.","Learn quantity estimation, drafting and project scheduling. Seek supervised site experience.","Draw a classroom floor plan to scale and estimate the floor area."],
    ["Surveying & drafting","Record measurements and turn them into plans.","Practise instrument readings, CAD and map interpretation. Check employer requirements for survey roles.","Map your school grounds at a consistent scale with a teacher."]],
  ["electrical","Electrical Engineering","Power systems, motors and control circuits.","Learn diagrams, measurements and electrical safety under instructor supervision.","bolt",1,
    ["Power systems","Work with electrical supply and distribution teams.","Study circuit theory and safety procedures. Check licensing rules before taking on any regulated work.","Model a household power budget from labelled appliance ratings."],
    ["Industrial controls","Help automate industrial processes.","Study control diagrams and practise with approved training simulators under supervision.","Draw a flowchart for an automatic water tank indicator."]],
  ["electronics","Electronics & Communication","Digital circuits, sensors and communication systems.","Learn to read schematics and test circuits in supervised labs. Keep records of test results.","chip",4,
    ["Embedded systems","Connect software to sensors and devices.","Practise programming, data sheets and hardware testing with a lab instructor.","Simulate a temperature display and show how the reading changes."],
    ["Telecom support","Help monitor communication networks.","Study signal fundamentals and network diagrams. Learn to report faults using clear service notes.","Sketch a school network and label what each device does."]]
];
disciplines.forEach(([id,title,desc,action,icon,tone,...roles],i)=>{
  const ends = roles.map(([name,summary,steps,project],j)=>{
    const key=id+j;
    goal(key,name,summary,steps,project,"Compare related roles in "+title.toLowerCase()+" and check what further qualifications each one needs.",icon,(tone+j)%6);
    return key;
  });
  field(id,title,desc,action,[id+"degree",id+"training",id+"jobs"],icon,tone);
  course(id+"degree","B.Tech lateral entry","Usually 3 more years","Enter the second year of an eligible engineering degree.","Check accepted diploma branches, marks and seat availability. Apply through your state or university’s lateral entry process, such as AP ECET in Andhra Pradesh. Complete counselling, bridge courses if required and the degree.","campus",0,["ap"],ends,"Choose an area to specialise in");
  course(id+"training","Diploma apprenticeship","Duration varies","Develop workplace skills with a training employer.","Check NATS eligibility for your completed diploma. Register, search by branch and location, check the stipend and duration, and apply for suitable technician apprenticeships. A permanent job is a separate step.","gear",1,["nats"],ends,"Choose a training focus");
  course(id+"jobs","Entry-level work","After your diploma","Apply for junior technical or trainee positions.","Prepare a project portfolio, diploma records and a one-page CV. Search for trainee or technician openings that accept your branch, and check role, age and any licensing requirements.","case",2,["ncs"],ends,"Which kind of work suits you?");
  if(i<3){
    const major=["intcs","intmech","intcivil"][i];
    field(major,i===0?"Computer Science":title,desc,"Complete the two-year pre-university course (PUC). Check current branch allocation rules. If allotted your preferred branch, focus on the four-year B.Tech curriculum. "+action,[major+"work",major+"study"],icon,tone);
    course(major+"work","Industry experience","During B.Tech","Prepare for internships and graduate roles.","Build projects during the degree, arrange a supervised internship through the campus or a company, then prepare for placement assessments.","case",1,["ncs"],ends);
    course(major+"study","Higher studies","After B.Tech","Prepare for a specialised postgraduate course.","Try a faculty project, read relevant course requirements and check accepted entrance exams such as GATE for participating M.Tech programmes. Apply separately for admissions.","book",0,["aicte"],ends);
  }
});
const trades = [
  ["wire","Electrician","Electrical systems, equipment and workplace safety.","Complete supervised practicals and learn to interpret wiring diagrams. Check state licensing requirements before independent work.","bolt",3,"2 years",["Building electrical services","Read building plans and learn safe work permits under supervision.","Draw a room layout showing light and switch locations."],["Industrial maintenance","Learn motor basics and equipment records under a qualified supervisor.","Design a simple shift maintenance checklist."]],
  ["fitter","Fitter","Measuring, fitting and assembling machine parts.","Practise measurement and assembly in a supervised workshop. Keep a log of the tolerances you achieved.","gear",1,"2 years",["Mechanical assembly","Study drawings, measurement tools and quality records.","Draw an exploded view of a simple pen."],["Workshop maintenance","Learn how a supervisor schedules inspections and records faults.","Draft a weekly tool inventory form."]],
  ["copa","Computer Operator & Programming Assistant","Office software, basic coding and data handling.","Practise typing, document formatting, spreadsheets, basic programming and privacy-conscious record keeping.","screen",2,"1 year",["Office computing","Build accuracy in documents, spreadsheets and record management.","Prepare a fictional student marks register with formulas."],["Web support","Learn HTML and CSS, test pages and write guides for users.","Build a small page listing school events."]],
  ["em","Electronics Mechanic","Electronics servicing, testing and assembly.","Learn component identification, safe lab practice and reporting with an instructor.","chip",0,"2 years",["Device servicing","Learn supervised fault diagnosis and customer communication.","Make a mock device intake and repair record."],["Electronics assembly","Practise quality inspection and reading component specifications.","Create a parts catalogue from a school electronics kit."]]
];
trades.forEach(([id,title,desc,action,icon,tone,time,...roles])=>{
  const ends = roles.map(([name,steps,project],j)=>{
    goal(id+j,name,steps,"Keep a signed log of supervised practice. Ask your training officer which certifications, age rules and safety requirements apply to this role.",project,"Consider a related trade specialisation or check your state’s diploma entry rules for ITI graduates.",icon,(tone+j)%6);
    return id+j;
  });
  field(id,title,desc,action+" Complete the trade assessments and collect your certificate.",[id+"apprentice",id+"work"],icon,tone,time);
  course(id+"apprentice","Trade apprenticeship","Duration varies","Continue learning with an employer after ITI.","Check age and trade eligibility on Apprenticeship India. Compare approved openings, training periods and stipends. Apply, interview and confirm the contract before joining.","gear",0,["apprenticeship"],ends,"Choose a workplace focus");
  course(id+"work","Trainee positions","After ITI","Look for supervised entry-level work in your trade.","Prepare your trade certificate, project examples and a CV. Check your institute placement cell and verified job listings. Confirm age, supervision and licensing rules.","case",1,["ncs"],ends,"Choose a workplace focus");
});
field("it","Information Technology","Support users, work with data and build basic websites.","Practise spreadsheets, web skills and troubleshooting. Check maths requirements before selecting a computer degree.",["computing","itwork"],"code",2);
field("tourism","Tourism & Hospitality","Plan itineraries, speak to guests and organise events.","Study geography and communication. Make sure your Class 12 combination includes English for courses that require it.",["hotel","tourwork"],"pin",1);
field("media","Design & Mass Media","Learn visual design, storytelling and media production.","Choose an available media or design skill subject. Build a portfolio of original posters, articles and short stories.",["design","humanities"],"pen",4);
field("retail","Retail & Marketing","Explore customer service, promotion and store operations.","Practise sales communication, stock records and simple accounts. Build a sample product catalogue.",["business","retailwork"],"case",3);
course("itwork","IT support training","Varies by provider","Build workplace experience with common digital tools.","Complete Class 12 and compare verified skill courses or trainee roles that accept your subject mix. Ask to see the practical syllabus and total fees.","screen",1,["ncs"],["copa0","computer1"]);
course("tourwork","Tourism traineeships","Varies by employer","Learn customer service on the job.","Complete Class 12 and check local trainee vacancies for language and age requirements. Verify the employer, hours and training terms before accepting an offer.","people",0,["ncs"],["frontdesk","events"]);
course("retailwork","Retail traineeships","Varies by employer","Get experience in customer service and store operations.","Complete Class 12. Check age and subject requirements for retail trainee roles. Verify training terms and prepare for customer scenarios in interviews.","case",1,["ncs"],["marketing","operations"]);
const tree = [roots,fields,courses,targets];
const options = ids => ids.length===0?Object.keys(roots):ids.length<4?permitted(ids,tree[ids.length-1][ids.at(-1)].children):[];
const nodes = ids => ids.map((id,i)=>tree[i][id]);
const valid = ids => Array.isArray(ids) && ids.length<=4 && ids.every((id,i)=>options(ids.slice(0,i)).includes(id));
const allPaths = [];
function enumerate(ids=[]){
  if(ids.length===4) allPaths.push(ids);
  else for(const id of options(ids)) enumerate([...ids,id]);
}
// Require complete tokens for short queries such as CA, ITI and IIT.
const subjectAliases = {
  engineering:"BTech BE software engineer CSE computer science AI ML ECE EEE artificial intelligence machine learning civil electrical electronics mechanical chemical data science",
  nit:"NIT IIIT NITs IIITs", iit:"IIT IITs", ca:"CA chartered accountancy",
  computer:"CSE computer science", intcs:"CSE", electronics:"ECE", electrical:"EEE", civil:"CE",
  medicine:"medical", doctor:"MBBS physician", dentist:"dental", nurse:"nursing", bcom:"BCom",
  science:"BSc", pharma:"BPharm", design:"BDes designer", advocate:"lawyer LLB", ux:"designer UX UI",
  accounting:"accounts accountant", inter:"inter intermediate junior college", diploma:"polytechnic poly",
  iti:"industrial training institute", wire:"electrician", developer:"software engineer coding",
  integrated:"IIIT RGUKT", mpc:"PCM maths mathematics math", bipc:"PCB biology", arts:"humanities"
};
function searchPaths(text,filter){
  const normal=normalise;
  const words=normal(text);
  const exactGoals={ca:"ca",mbbs:"doctor",bds:"dentist",bcom:"bcom",iit:"iit",nits:"nit",nit:"nit"};
  const wanted=words.filter(w=>Object.hasOwn(exactGoals,w)).map(w=>exactGoals[w]);
  const result=new Map();
  for(const ids of allPaths){
    if(filter&&ids[0]!==filter)continue;
    if(wanted.length&&!wanted.includes(ids[3]))continue;
    const list=nodes(ids);
    const index=searchIndex.get(ids.join("/"));
    if(!words.every(w=>index.some(t=>t===w||(w.length>=4&&t.startsWith(w)))))continue;
    if(!result.has(ids[3]))result.set(ids[3],[]);
    result.get(ids[3]).push(ids);
  }
  return result;
}
