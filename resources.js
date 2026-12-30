"use strict";
Object.assign(sources,{
  vci:["Veterinary Council of India","https://vci.dahd.gov.in/"],
  eap:["AP EAPCET","https://cets.apsche.ap.gov.in/EAPCET/Eapcet/EAPCET_Homepage.aspx"],
  apcoun:["APSCHE exams & admissions","https://cets.apsche.ap.gov.in/APSCHE/APSCHEHome.aspx"],
  ecet:["AP ECET","https://cets.apsche.ap.gov.in/ecet/ECET/ECET_HomePage.aspx"],
  sat:["SATHEE by IIT Kanpur","https://sathee.prutor.ai/sathee-jee"],
  ntr:["Dr NTR University of Health Sciences","https://drntr.uhsap.in/index/Admissions"],
  ag:["ANGRAU admissions","https://angrau.ac.in/"],
  vet:["AP Veterinary University","https://svvu.edu.in/"],
  ayush:["AYUSH counselling","https://aaccc.gov.in/ug-counselling/"],
  nata:["NATA","https://www.nata.in/"],
  coa:["Council of Architecture","https://coa.gov.in/"],
  nchm:["NCHM JEE","https://exams.nta.nic.in/nchm-jee/"],
  ncet:["NCET","https://exams.nta.nic.in/NCET/"],
  nda:["UPSC","https://upsc.gov.in/"],
  bos:["ICAI Board of Studies","https://boslive.icai.org/"],
  viteee:["VITEEE","https://viteee.vit.ac.in/"],
  bit:["BITS admissions","https://www.bitsadmission.com/BITSAT_LP/index.html"],
  aplaw:["AP LAWCET","https://cets.apsche.ap.gov.in/lawcet/LAWCET/LAWCET_HomePage.aspx"],
  dgts:["Bharat Skills","https://bharatskills.gov.in/"],
  school:["NCERT textbooks","https://ncert.nic.in/textbook.php"],
  gate:["GATE 2026 archive","https://gate2026.iitg.ac.in/download.html"]
});
// Keep official notices separate from teaching material and commercial listings.
const guides={};
const lesson=(label,id)=>[label,"https://www.youtube.com/watch?v="+id];
function guide(key,name,official,how,free,watch,paid,why){
  guides[key]={name,official,how,free,watch,paid,why};
}
const apPapers=["APSCHE question papers & keys","https://cets.apsche.ap.gov.in/EAPCET/EAPCET/EAPCET_ExamPapers.aspx"];
const artClass=["Creative Edge design coaching","https://www.toprankers.com/creativedge-by-toprankers"];
guide("direct","University admissions","ugc","Verify the university and its admissions website. Compare branch requirements and follow its selection rules. For institute-specific tests, use the exact test name on the previous screen.",
  sources.ugc,[lesson("How to compare engineering colleges","SMc83EVZ6BE")]);
guide("state","AP EAPCET · Engineering","eap",
  "Start with an Engineering paper. Solve 15 maths questions, check the key and list your mistakes. Repeat with physics and chemistry before trying a full mock.",
  apPapers,[lesson("Maths problems · Binomial theorem","PGlB-qdJeOM"),lesson("Physics · Electric charges","khHdSlYqhmU"),lesson("Organic chemistry · Past questions","gsUjQoAU5YU"),lesson("How seat allotment works","GRWaGUYtMJI")],
  ["PW · AP EAPCET Telugu classes","https://www.pw.live/bseap/exams/ap-eapcet-online-coaching"],"Useful if you want regular Telugu lessons and a fixed practice schedule. Check the MPC batch for your exam year.");
guide("agri","AP EAPCET · Agriculture & Pharmacy","eap",
  "Choose the Agriculture and Pharmacy paper. Practise botany and zoology separately, then time the physics and chemistry sections.",
  apPapers,[lesson("Botany · BiPC paper walkthrough","LbR247DhP0A"),lesson("Biological classification · Telugu","wGqDeTyvKyg")],
  ["Mana College Guide · BiPC mocks","https://manacollegeguide.com/mock-test/ap-eapcet-bipc-2027"],"Try the free sample first. The full series is useful if you need more timed BiPC practice.");
guide("jee","JEE Main · Paper 1","jee","Use SATHEE to review a weak PCM topic. Solve its questions without notes, then try a full timed paper. Check the NTA bulletin before applying.",
  sources.sat,[lesson("Physics · Straight-line motion","648IdU-8jZ4"),lesson("Maths · Quadratic equations","WshR0IzxWzU"),lesson("Chemistry · Atomic structure","sziNY_YN730")],["ALLEN · JEE test series","https://allen.in/jee/online-test-series-class-12"],"Choose this for additional full-length tests after you can solve chapter exercises independently.");
guide("advanced","JEE Advanced","adv","Try both papers from the same year. Write down the reasoning for each solution before watching the walkthrough.",
  ["IIT past papers","https://jeeadv.ac.in/archive.html"],[lesson("Advanced maths · Paper 1 solutions","3koJf4eBU34"),lesson("Advanced chemistry · Paper 1 solutions","f6U5f6CWFu4")],
  ["ALLEN · Main + Advanced series","https://allen.in/jee/online-test-series-class-12"],"Useful for extra two-paper practice. Check what is included before buying another Main or Advanced pack.");
guide("neet","NEET UG","neet","Start with NCERT biology and chemistry. Redraw one diagram from memory, work through physics problems and use a weekly timed test to check progress.",
  sources.school,[lesson("Biology · Cell structure","kwXH2FmP6UY"),lesson("Physics · Current electricity","30zx6GKG-xk"),lesson("Chemistry · Chemical bonding","yhK9lm1ugSc")],
  ["ALLEN · NEET test series","https://allen.in/neet/online-test-series-class-12"],"Consider a test series for exam timing and feedback after you have a regular NCERT revision plan.");
guide("poly","AP POLYCET","poly","Revise Class 10 maths, physics and chemistry. Start with the state board study material. Check the latest paper pattern before doing a timed mock.",
  ["SBTET study material · English","https://polycetap.nic.in/ENGLISH_MEDIUM.pdf"],[lesson("AP POLYCET · Maths paper review","27Wem2eyKFM")],
  ["ManaClass · AP POLYCET packs","https://manaclass.in/plans/"],"Choose a POLYCET pack only if you want more timed practice after the free material.");
guide("ecet","AP ECET · Lateral entry","ecet","Open the paper for your diploma branch. List your weakest core topics and practise those alongside the common maths and science sections.",
  ["AP ECET branch papers & keys","https://cets.apsche.ap.gov.in/ecet/ECET/ECET_ExamPapersKeys.aspx"],[lesson("ECET maths · Telugu problems","l2FB63h1rWw"),lesson("Circles · Worked questions","2Ikx9G_syVE")],
  ["Toppers Path · ECET classes","https://www.topperspathacademy.com/"],"Compare a demo with your AP ECET branch syllabus before paying for guided revision.");
guide("vit","VITEEE","viteee","Check the subject group required for your preferred VIT branch. Try the official mock when available, then practise aptitude and English under a timer.",
  sources.viteee,[lesson("VITEEE · Aptitude questions","RuVJ_oPxGOE")],["Quizrr · VITEEE mocks","https://www.quizrr.in/viteee-met-srmjeee-test-series/"],"Consider this if you need more exam-specific timed papers. Confirm your year and paper group.");
guide("bits","BITSAT","bit","Use the official brochure and sample test. Alternate PCM revision with short English and logical reasoning sets.",
  ["BITS admission FAQs","https://www.bitsadmission.com/FD/BITSAT_FAQs.html"],[lesson("English and logical reasoning","OxRJklfFox8")],["MathonGo · BITSAT course","https://www.mathongo.com/bitsat-crash-course/"],"Useful for a structured revision schedule if your PCM foundations are in place.");
guide("cuet","CUET UG","cuet","Read the university’s subject rules first. Pick the correct CUET papers, then practise each selected subject and language using the current syllabus.",
  sources.cuet,[lesson("English · Reading comprehension","7f3qF_9XnZE"),lesson("English · Practice questions","ELWI8ZFHyms")],
  ["Career Launcher · CUET tests","https://www.careerlauncher.com/cl-online/product-group-products.jsp?method=default&prodCat=CUET&prodGroup=Test+Series"],"Useful for timed mocks if the package covers the exact domain and language papers you chose.");
guide("clat","CLAT UG","clat","Read a news article daily. Summarise its argument in three lines. Practise a passage each in English, legal reasoning and logic, then review mistakes.",
  sources.clat,[lesson("Legal reasoning · Past passages","utECDWa4sNk")],["LegalEdge · CLAT coaching","https://www.toprankers.com/legaledge"],"Consider the mock review option if you need feedback on reading speed and legal reasoning.");
guide("aplaw","AP LAWCET · 5-year law","aplaw","Choose the five-year paper for Class 12 applicants. Practise mental ability, current affairs and legal aptitude. Check answers against the key.",
  ["Official five-year paper & key","https://cets.apsche.ap.gov.in/LAWCET/PDF/EXAM_PAPER/LAW_5_QP_KEY_SHIFT_2.pdf"],[lesson("LAWCET · Constitution questions","wJYAsKB74oo")],["LegalEdge · AP LAWCET mocks","https://www.toprankers.com/ap-lawcet-mock-test-series"],"Use free samples first. Check the five-year paper and total price if you want additional mocks.");
guide("ca","CA Foundation","icai","Check ICAI registration cut-offs and study periods. Read the Board of Studies modules first. Practise journal entries and complete official mock papers.",
  sources.bos,[lesson("ICAI · Company accounts","pZwdMVKl7f8")],["PW · CA Foundation coaching","https://www.pw.live/ca/foundation/batches"],"Use a guided batch if you need a timetable or doubt support. Compare it with the free ICAI lectures first.");
guide("nid","NID Design Aptitude Test","nid","Read the B.Des handbook and try the sample paper before viewing answers. Draw everyday objects from different angles and explain your design decisions.",
  sources.nid,[lesson("NID · Solved drawing exercises","jSNGlwfJW38")],artClass,"A design course is most useful for individual critique. Ask how often an instructor reviews your work.");
guide("nata","NATA · Architecture","nata","Check the current NATA brochure. Draw rooms in perspective, practise visual reasoning and compare a timed sketch with an untimed one.",
  sources.nata,[lesson("One, two and three-point perspective","uMoU1bFwrPM")],artClass,"Look for an architecture class with drawing feedback if perspective is difficult to practise alone.");
guide("nchm","NCHM JEE","nchm","Read the bulletin, then practise English, numerical ability and service situations. For each scenario explain why a response helps the guest.",
  sources.nchm,[lesson("Service aptitude · Worked examples","0XwVWw3zCjk")],["ToppersExam · NCHM JEE tests","https://toppersexam.com/MANAGEMENT-EXAMS/NCHMCT-JEE/packages_645.html"],"Use an extra mock pack for timing practice after checking a sample against the latest exam pattern.");
guide("ncet","NCET · Teacher education","ncet","Check the participating institution, school stage and subject combination. Practise teaching aptitude, language and your selected domain papers.",
  sources.ncet,[lesson("Teaching aptitude · Past questions","O9acQDyua54")],["CUET Concept · NCET courses","https://cuetconcept.com/new-courses"],"Filter for NCET ITEP. Confirm whether domain subjects are included before buying a non-domain course.");
guide("nda","NDA & NA examination","nda","Check the UPSC eligibility notice for your preferred wing. Try one maths paper and one General Ability Test. Review each separately.",
  ["UPSC past question papers","https://www.upsc.gov.in/exam-documents/question-papers/?field_exam_name_value=Nda"],[lesson("NDA maths · Worked questions","8dUi_HujR2w")],["PW · NDA batches","https://www.pw.live/defence/nda/batches"],"Consider scheduled teaching if you need help balancing maths and the General Ability Test.");
guide("gate","GATE · After engineering","gate","Check your intended postgraduate course and its accepted GATE paper. Use past questions in one core topic at a time, then add general aptitude.",
  ["GATE papers & keys","https://gate2026.iitg.ac.in/QPs-answer-keys.html"],[lesson("General aptitude for all branches","ZECT6Pj0Sv0")],["MADE EASY · GATE test series","https://www.madeeasy.in/ots/gate"],"Check that the pack covers your chosen paper and includes worked solutions.");
guide("degree","College or merit admission","apcoun","Check whether the college uses AP online degree admissions (OAMDC), direct merit or a separate test. For merit admission focus on board results. Follow current notices for dates.",
  ["APSCHE · Degree admissions example","https://oamdc.ucanapply.com/?appid=OAMDC"],[lesson("AP degree web options · Demonstration","QFb3lxDEMRY")]);
guide("work","Job and apprenticeship preparation","ncs","Make a one-page CV. Add one project, list the tools you used and practise explaining it. Use the employer’s official vacancy for eligibility and dates.",
  sources.ncs,[lesson("Career preparation · TCS iON","hQZbhsnOaJ8")]);
guide("iti","ITI admission & practical skills","dgt","Check the state ITI notice for merit or selection rules. Find your trade on Bharat Skills. Begin with theory and practise equipment skills only under supervision.",
  sources.dgts,[lesson("How to use Bharat Skills","CpaduOuj4eo")]);
guide("rgukt","RGUKT AP · After Class 10","rgukt","Read the new admission notice before applying. Focus on your Class 10 results, confirm your documents and check selection lists directly with RGUKT.",
  sources.rgukt,[lesson("Choosing a stream after Class 10","oUfHwurW-nc")]);
guide("health","AP health university admissions","ntr","Read the prospectus for the specific course and quota. Confirm the accepted score, medical requirements, merit list and separate web-option deadlines.",
  sources.ntr,[lesson("Biology revision · Cell structure","kwXH2FmP6UY")]);
