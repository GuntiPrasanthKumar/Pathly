"use strict";
window.PATHLY_I18N = window.PATHLY_I18N || {};

const PATHLY_LANGS = [
  { code: "en", htmlLang: "en-IN", native: "English", googleFont: null, canvasFont: '"DM Sans", Arial, sans-serif' },
  { code: "te", htmlLang: "te-IN", native: "తెలుగు", googleFont: "Noto+Sans+Telugu:wght@400;700", canvasFont: '"Noto Sans Telugu", "Nirmala UI", "Kohinoor Telugu", "DM Sans", sans-serif' },
  { code: "hi", htmlLang: "hi-IN", native: "हिन्दी", googleFont: "Noto+Sans+Devanagari:wght@400;700", canvasFont: '"Noto Sans Devanagari", "Nirmala UI", "Kohinoor Devanagari", "DM Sans", sans-serif' },
  { code: "ta", htmlLang: "ta-IN", native: "தமிழ்", googleFont: "Noto+Sans+Tamil:wght@400;700", canvasFont: '"Noto Sans Tamil", "Nirmala UI", "Tamil Sangam MN", "DM Sans", sans-serif' },
  { code: "kn", htmlLang: "kn-IN", native: "ಕನ್ನಡ", googleFont: "Noto+Sans+Kannada:wght@400;700", canvasFont: '"Noto Sans Kannada", "Nirmala UI", "Kannada Sangam MN", "DM Sans", sans-serif' },
  { code: "ml", htmlLang: "ml-IN", native: "മലയാളം", googleFont: "Noto+Sans+Malayalam:wght@400;700", canvasFont: '"Noto Sans Malayalam", "Nirmala UI", "Malayalam Sangam MN", "DM Sans", sans-serif' }
];

const LANG_KEY = "pathly:lang:v1";

function detectSavedLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    if (v && PATHLY_LANGS.some(l => l.code === v)) return v;
  } catch {}
  return "en";
}

let currentLang = detectSavedLang();

function getLangMeta(code = currentLang) {
  return PATHLY_LANGS.find(l => l.code === code) || PATHLY_LANGS[0];
}

function getDict(code = currentLang) {
  return (code !== "en" && window.PATHLY_I18N[code]) || null;
}

function fmt(str, vars) {
  if (!vars || typeof str !== "string") return str;
  return str.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : "{" + k + "}"));
}

const EN_UI = {
  metaDescription: "Explore study paths after Class 10 in India. Compare streams, courses and entrance exams and download a personal career roadmap as a PDF.",
  siteTagline: "Pathly · Career guidance for students in India",
  titleHome: "Pathly · Your roadmap after Class 10",
  titleSuffix: " | Pathly",
  titleRoadmapPrefix: "Your roadmap · ",
  skipToContent: "Skip to content",
  brandAria: "Pathly home",
  navAria: "Main navigation",
  langLabel: "Language",
  footerText: "Pathly · Career guidance for students in India",
  footerSources: "Sources & guidance",
  noscript: "Enable JavaScript to explore your paths and generate a roadmap.",
  navExplore: "Explore paths",
  navCareers: "Career library",
  navSaved: "Saved paths",
  howItWorks: "How it works",
  stepOf4: "Step {n} of 4",
  explorePath: "Explore path",
  viewRoadmap: "View roadmap",
  select: "Select",
  savePath: "Save path",
  savedLabel: "Saved",
  removeSavedPath: "Remove from saved paths",
  savePathFor: "Save path for {name}",
  removeSavedPathFor: "Remove saved path for {name}",
  toastRemoved: "Removed from saved paths",
  toastSavedDevice: "Path saved on this device",
  toastSavedSession: "Saved for this session",
  toastPrintViewer: "Choose Print in the PDF viewer",
  toastPdfReady: "Your PDF is ready",
  heroTitleHtml: "What’s next after <span>Class 10?</span>",
  heroSubtitle: "Explore your options and build a personalised career roadmap.",
  chooseYourPath: "Choose your path",
  notSure: "Not sure?",
  takeQuickQuiz: "Take a quick quiz",
  haveGoalInMind: "Have a goal in mind?",
  otherWaysToStudy: "Other ways to study",
  goalPill_state: "AP EAPCET",
  goalPill_iit: "IIT Engineering",
  goalPill_doctor: "MBBS",
  goalPill_developer: "Software",
  goalPill_ca: "Chartered Accountant",
  goalPill_advocate: "Law",
  goalPill_ux: "Design",
  class10: "Class 10",
  back: "Back",
  startOver: "Start over",
  takeInterestQuiz: "Take the interest quiz",
  aboutItem: "About {name}",
  whatToDo: "What to do",
  continueExploring: "Continue exploring",
  stage2_inter: "What would you like to study next?",
  stage2_diploma: "What comes after your diploma?",
  stage2_iti: "What comes after ITI?",
  stage2_voc: "What would you like to do next?",
  stage2_open: "What comes after Class 12?",
  stage2_integrated: "What’s your goal for B.Tech?",
  stage2SummarySuffix: "{desc} Choose one option to explore where it can take you.",
  stage3Summary: "Choose one to see your complete roadmap and download it as a PDF.",
  helpfulApEngStage2: "For engineering in Andhra Pradesh, start with B.Tech and choose AP EAPCET. Other courses and colleges can have different admissions.",
  helpfulApEngStage3: "For Andhra Pradesh state seats, choose AP EAPCET. For IITs, start with JEE Main. Each route shows how to get a seat and which jobs to explore.",
  filterCoursesAria: "Filter these courses",
  filterCoursesPlaceholder: "Find a course, job or exam",
  optionsCount: "{n} options",
  optionOne: "{n} option",
  noCourseMatch: "No match. Try another subject.",
  planNote: "Admission rules, course lengths and subject names can change by state, institution and year. Verify the current notice before applying.",
  savedTitle: "Saved paths",
  savedSubtitle: "Bookmarks stay in this browser. Download a finished roadmap to keep a copy.",
  savedEmptyTitle: "No saved paths yet",
  savedEmptyBody: "Use the bookmark on any card to keep it here.",
  stillExploring: "Still exploring",
  libraryTitle: "Career library",
  librarySubtitle: "Search by career, entrance exam or subject to find a route from Class 10.",
  librarySearchPlaceholder: "Try doctor, software, IIT, NEET or law",
  librarySearchAria: "Search careers",
  allPaths: "All paths",
  goalOne: "{n} goal",
  goalMany: "{n} goals",
  compareRoutes: "Compare {n} routes",
  noMatchingPaths: "No matching paths",
  noMatchingPathsBody: "Try a broader subject or a different starting path.",
  clearFilters: "Clear filters",
  softwareDev: "Software development",
  pickRouteDesc: "Pick a route to see its steps and entry requirements.",
  alsoConsiderCS: "Also consider Computer Science through engineering or a diploma.",
  routeInterMpcBtech: "Intermediate / MPC / B.Tech",
  routeDiplomaComp: "Polytechnic Diploma / Computer Engineering",
  closeAria: "Close",
  previousQuestion: "Previous question",
  quizCaption: "Interest quiz · {n} of 3",
  quizResultTitle: "Two paths to explore",
  quizResultBody: "These options match parts of your answers. Use them as a starting point, and compare what you would study.",
  quizResultCaption: "Your interests",
  retakeQuiz: "Retake quiz",
  howModalTitle: "How Pathly works",
  howStep1Title: "Choose your starting path",
  howStep1Body: "Pick how you want to study after Class 10. Try the short quiz if you’re undecided.",
  howStep2Title: "Explore your options",
  howStep2Body: "Choose a stream or trade, your next course and a goal. Use Back to try another route.",
  howStep3Title: "Keep your roadmap",
  howStep3Body: "Bookmark choices on this device or download a printable PDF with your steps, jobs, study resources and checklist.",
  takeTheQuiz: "Take the quiz",
  sourcesModalTitle: "Sources & guidance",
  sourcesModalBody: "Pathly covers common Indian study routes. AP refers to Andhra Pradesh. The options are examples and do not cover every eligible course.",
  officialWebsites: "Official websites",
  roadmapEyebrow: "YOUR CAREER ROADMAP",
  downloadPdf: "Download PDF",
  print: "Print",
  roadmapSectionsAria: "Roadmap sections",
  jumpSteps: "Steps",
  jumpBranchesJobs: "Branches & jobs",
  jumpJobs: "Jobs",
  jumpResources: "Study resources",
  jumpSavePrint: "Save & print",
  stepsHeadingState: "How do you get a seat after {school}?",
  stepsHeadingDefault: "Your steps after Class 10",
  changeChoices: "Change choices",
  changeChoiceTitle: "Change a choice",
  changeChoiceBody: "Choose where you want to go back. You can explore another route from there.",
  chooseAdmissionRoute: "Choose your admission route",
  chooseAdmissionRouteDesc: "Check which option your college and course accept.",
  howWebOptionsTitle: "How web options work?",
  howWebOptionsSub: "Try a college and branch example",
  whichBranch: "Which branch would you like?",
  whichJob: "Which job fits you?",
  branchExplain: "Select a branch to see possible jobs and change your PDF. These are examples. Check which branches your chosen college offers.",
  moreBranches: "More engineering branches ({n})",
  howToPrepare: "How to prepare for admission",
  whereToStart: "Where to start",
  resourcesExplain: "Use the official notice for rules and dates. Lessons show how to practise. Start with the free material before spending money.",
  keepYourRoadmap: "Keep your roadmap",
  myNextSteps: "My next steps",
  myCareerPlan: "My career plan",
  pdfIncludesDesc: "Your PDF includes each step, job options, study links and your checked tasks. Keep a copy on your phone or print on A4 paper.",
  anotherOption: "Another option",
  exploreAnotherPath: "Explore another path",
  backToSteps: "Back to steps",
  cseDisplay: "Computer Science (CSE)",
  jobsAfterDegree: "Jobs after {degree} in {branch}",
  whatYouWillLearn: "What you’ll learn · {focus}",
  selectAJob: "SELECT A JOB",
  topPick: "Top pick",
  fromTrainingToWork: "From training to work",
  qualificationNote: "Our top pick is a direct starting goal for this course. Some roles require further study, experience, registration or a recruitment exam. Check the actual vacancy.",
  recommendedStart: "RECOMMENDED START",
  yourSelectedJob: "YOUR SELECTED JOB",
  skillsToBuild: "Skills to build",
  firstProjectOrTask: "A first project or task",
  freeCourseCs50: "Free course · Harvard CS50x",
  bestPlaceFree: "Best place to start · Free",
  freeOnYouTube: "Free on YouTube",
  ytPracticeNote: "Use these for practice. Check this year’s syllabus and dates on the official website.",
  optionalPaid: "Optional · Paid",
  noPaidCoaching: "No paid entrance coaching is suggested for this step.",
  seatsModalTitle: "How seat choices work",
  seatsModalCaption: "Practice example",
  seatsModalIntro: "Imagine you prefer two colleges for {b}. Web options are your choices, in order.",
  seatsCollegeA: "1. College A · {b}",
  seatsCollegeB: "2. College B · {b}",
  seatsQuestion: "At your turn, which seats are available to you?",
  seatsOpt0: "Both A and B",
  seatsOpt1: "Only College B",
  seatsOpt2: "Neither",
  seatsPrompt: "Choose an answer to see the example result.",
  seatsDisclaimer: "This example assumes you meet the admission rules. Actual allotment depends on rank, category, eligibility and vacancies.",
  seatsRes0: "College A is considered first because you placed it above B. You may receive your first choice.",
  seatsRes1: "If A is unavailable, your next choice is College B. You may receive B even though it was second.",
  seatsRes2: "You could get no seat in this round. Check later rounds and list other colleges you would actually attend.",
  teaserBranchOptions: "{n} branch options",
  teaserJobOptions: "{n} job options",
  teaserStudyResources: "Study resources",
  teaserMore: "More",
  stageMeritOamdc: "Merit / OAMDC",
  stageHealthAdmissions: "Health admissions",
  shortRouteJeeBoth: "JEE Main + Advanced"
};

const EN_PDF = {
  headerBadge: "CAREER ROADMAP   /   CLASS 10",
  footerLeft: "Pathly   /   Student guide for India",
  pageOf: "Page {num} of {total}",
  fromClass10: "From Class 10 to your next step",
  howWebOptionsWork: "How web options work",
  yourNextGoal: "Your next goal",
  jobsAndSkills: "Jobs and skills",
  yourChoice: "Your choice   /   {job}",
  skillsToBuild: "Skills to build",
  tryThisFirst: "Try this first",
  compareYourOptions: "Compare your options",
  compareSubtitle: "Our top pick is a direct starting goal. Check further training, licences and recruitment rules.",
  topPickTag: "  ·  TOP PICK",
  fromTrainingToWork: "From training to work",
  freeCs50: "Free course · cs50.harvard.edu/x/",
  anotherOption: "Another option",
  studyResourcesSub: "Study resources   /   {title}",
  bestPlaceFree: "Best place to start   /   Free",
  freeLessonsYt: "Free lessons on YouTube",
  optionalPaidPractice: "Optional paid practice",
  noPaidCoaching: "No paid entrance coaching is suggested for this step.",
  officialStartingPoint: "Official starting point",
  planYourPractice: "Plan your practice",
  planYourPracticeBody: "Check the current notice first. Write down your next deadline and the topics you want to revise. Open the next page for the second stage and your checklist.",
  officialWebsites: "Official websites",
  myChecklist: "My checklist"
};

const EN_QUIZ = [
  {
    q: "What would you enjoy doing most?",
    a: [
      "Solving maths puzzles or writing code",
      "Learning about health and nature",
      "Planning a budget or starting a business",
      "Writing, creating art or debating",
      "Making or repairing things",
      "Helping customers or organising trips"
    ]
  },
  {
    q: "How do you like to learn?",
    a: [
      "Through classes, reading and exams",
      "By designing and testing projects in a lab",
      "With a trainer in a workshop",
      "Through real tasks alongside school subjects"
    ]
  },
  {
    q: "Which plan sounds best right now?",
    a: [
      "Keep university and entrance exam options open",
      "Get a technical diploma, then work or study further",
      "Start learning a trade in one or two years",
      "Complete Class 12 while learning a job skill",
      "I’m still exploring"
    ]
  }
];

function t(key, vars) {
  const d = getDict();
  return fmt(d?.ui?.[key] ?? EN_UI[key] ?? key, vars);
}

function tPdf(key, vars) {
  const d = getDict();
  return fmt(d?.pdf?.[key] ?? EN_PDF[key] ?? key, vars);
}

function tQuizQuestion(index) {
  const d = getDict();
  const item = d?.quiz?.[index];
  const en = EN_QUIZ[index];
  return {
    q: item?.q ?? en.q,
    a: en.a.map((ans, i) => item?.a?.[i] ?? ans)
  };
}

function tStep(key, enTitle, enBody, vars) {
  const d = getDict();
  const s = d?.steps?.[key];
  return {
    title: fmt(s?.title ?? enTitle, vars),
    body: fmt(s?.body ?? enBody, vars)
  };
}

function tPlannerText(key, enText, vars) {
  const d = getDict();
  return fmt(d?.planner?.[key] ?? enText, vars);
}

function tRoot(id, prop) {
  const d = getDict();
  return d?.roots?.[id]?.[prop] ?? roots[id]?.[prop] ?? "";
}

function tField(id, prop) {
  const d = getDict();
  return d?.fields?.[id]?.[prop] ?? fields[id]?.[prop] ?? "";
}

function tCourse(id, prop) {
  const d = getDict();
  return d?.courses?.[id]?.[prop] ?? courses[id]?.[prop] ?? "";
}

function tTarget(id, prop) {
  const d = getDict();
  return d?.targets?.[id]?.[prop] ?? targets[id]?.[prop] ?? "";
}

function tNodeAt(level, id) {
  const base = tree[level][id];
  if (!base) return null;
  const bucket = ["roots", "fields", "courses", "targets"][level];
  const tr = getDict()?.[bucket]?.[id];
  if (!tr) return base;
  return { ...base, ...tr };
}

function tNodes(ids) {
  return ids.map((id, i) => tNodeAt(i, id));
}

function tSource(key) {
  const s = sources[key];
  if (!s) return ["", ""];
  const name = getDict()?.sources?.[key] ?? s[0];
  return [name, s[1]];
}

function tGuide(key) {
  const g = guides[key];
  if (!g) return null;
  const tr = getDict()?.guides?.[key];
  if (!tr) return g;
  return {
    ...g,
    name: tr.name ?? g.name,
    how: tr.how ?? g.how,
    free: [tr.free ?? g.free[0], g.free[1]],
    watch: g.watch.map(([lbl, url], i) => [tr.watch?.[i] ?? lbl, url]),
    paid: g.paid ? [tr.paid ?? g.paid[0], g.paid[1]] : g.paid,
    why: tr.why ?? g.why
  };
}

function tBranchName(branchKey) {
  if (!branchKey) return "";
  if (branchKey === "Still exploring") return t("stillExploring");
  return getDict()?.branches?.[branchKey]?.name ?? branchKey;
}

function tBranchCode(branchKey) {
  return getDict()?.branches?.[branchKey]?.code ?? branches[branchKey]?.[0] ?? branchKey;
}

function tBranchFocus(branchKey) {
  return getDict()?.branches?.[branchKey]?.focus ?? branches[branchKey]?.[1] ?? "";
}

function tBranchProject(branchKey) {
  return getDict()?.branchProjects?.[branchKey] ?? branchProjects[branchKey] ?? "";
}

function tJobName(jobKey) {
  if (!jobKey) return "";
  return getDict()?.jobs?.[jobKey] ?? jobKey;
}

function tJobProfile(jobKey, p) {
  const d = getDict();
  const enProfile = jobProfile(jobKey, p);
  if (!d) return enProfile;
  const trRole = d.roleDetails?.[jobKey];
  if (trRole) {
    let fit = trRole[0];
    if (jobKey === "Software developer" && p.branch !== "Computer Science" && trRole[3]) {
      fit = trRole[3];
    }
    return {
      fit,
      skills: trRole[1],
      project: trRole[2]
    };
  }
  const skills = p.branch ? tBranchFocus(p.branch) : tTarget(p.ids[3], "desc");
  const project = p.branch ? tBranchProject(p.branch) : tTarget(p.ids[3], "project");
  const short = jobKey.toLowerCase();
  const patternKeys = [
    [/officer cadet|commissioned/, "fitOfficer"],
    [/nurse|therapist|medicine|pharmacist|doctor|practitioner|optometrist|dietitian|veterinar/, "fitCare"],
    [/teacher|educator/, "fitTeacher"],
    [/research|scientist/, "fitResearch"],
    [/technician|electrician|technologist|fitter|assembly/, "fitTechnician"],
    [/developer|designer|illustrator|animator|model|artis|cad |drafter/, "fitCreator"],
    [/analyst|audit|accounts|data|estimation|credit|tax |planner/, "fitAnalyst"],
    [/writer|reporter|editor|content|producer/, "fitWriter"],
    [/quality|testing|test |compliance/, "fitQuality"],
    [/coordinator|operations|supervisor|assistant|associate/, "fitCoordinator"],
    [/engineering|engineer/, "fitEngineer"],
    [/advocate|lawyer|legal/, "fitLegal"]
  ];
  const matched = patternKeys.find(([pat]) => pat.test(short))?.[1] || "fitDefault";
  const fit = d.planner?.[matched] ?? enProfile.fit;
  return { fit, skills, project };
}

function tMethodName(key) {
  const d = getDict();
  if (d?.methodNames?.[key]) return d.methodNames[key];
  return methodNames[key] || tStageLabel(key);
}

function tStageLabel(key) {
  if (key === "degree") return t("stageMeritOamdc");
  if (key === "health") return t("stageHealthAdmissions");
  return tGuide(key).name.split(" · ")[0];
}

function ensureScriptFont(code) {
  const meta = getLangMeta(code);
  if (!meta.googleFont) return;
  const id = "pathly-font-" + code;
  if (!document.getElementById(id)) {
    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=" + meta.googleFont + "&display=swap";
    document.head.appendChild(link);
  }
  if (document.fonts && document.fonts.load) {
    const family = meta.canvasFont.split(",")[0].replace(/["']/g, "").trim();
    document.fonts.load("400 16px " + family).catch(() => {});
    document.fonts.load("700 16px " + family).catch(() => {});
  }
}

function applyDocumentLanguageMeta() {
  const meta = getLangMeta();
  document.documentElement.lang = meta.htmlLang;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("metaDescription"));
  const skip = document.querySelector(".skip");
  if (skip) skip.textContent = t("skipToContent");
  const brand = document.querySelector(".brand");
  if (brand) brand.setAttribute("aria-label", t("brandAria"));
  const navEl = document.getElementById("nav");
  if (navEl) navEl.setAttribute("aria-label", t("navAria"));
  const footerSpan = document.querySelector("footer span");
  if (footerSpan) footerSpan.textContent = t("footerText");
  const footerBtn = document.querySelector('footer button[data-action="sources"]');
  if (footerBtn) footerBtn.textContent = t("footerSources");
  const langSelect = document.getElementById("langSelect");
  if (langSelect) {
    langSelect.value = currentLang;
    langSelect.setAttribute("aria-label", t("langLabel"));
  }
}

ensureScriptFont(currentLang);
