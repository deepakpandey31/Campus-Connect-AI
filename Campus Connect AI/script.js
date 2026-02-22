/* ══════════════════════════════════════════════
   Campus Connect AI — Script
   Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur
   100+ Token Knowledge Base + Full Chat Engine
══════════════════════════════════════════════ */

// ═══════════════════════════════════════════
//  KNOWLEDGE BASE — 100+ TOKENS
// ═══════════════════════════════════════════
const KB = {

  /* ── Cultural & Events ── */
  "cultural event": {
    answer: "🎭 SHANKHANAD is the flagship three-day Cultural, Technical, Artistic, and Literary festival of AITD Kanpur, organized at a massive college-wide level.\n\n• Duration: 3 days\n• Usually held after Semester 1\n• Venue: College Ground, AITD Campus\n• Includes cultural performances, technical exhibitions, art shows, and literary competitions\n• Prize distribution ceremony is held at the end of the complete event\n• Students from all departments actively participate and compete\n\nStay updated via official notice boards and college WhatsApp groups.",
    department: "Cultural Department",
    email: "priyanshusinghsikarwar12@gmail.com or Chalnabae@gmail.com",
    followUp: ["technical fest", "sports", "freshers", "farewell"]
  },
  "shankhanad": {
    answer: "🎭 SHANKHANAD is AITD Kanpur's prestigious multi-day cultural, technical, artistic, and literary festival.\n\n• The event spans 3 days and is held at the college ground\n• Generally organized after completion of Semester 1\n• Features cultural performances, technical showcases, art exhibitions, debates, and quiz competitions\n• All departments participate\n• Prize ceremony held at the conclusion of the event",
    department: "Cultural Department",
    email: "priyanshusinghsikarwar12@gmail.com or Chalnabae@gmail.com",
    followUp: ["sports", "technical fest", "freshers"]
  },
  "sports": {
    answer: "🏆 AAVEG is the annual sports festival of AITD Kanpur — a thrilling combination of indoor and outdoor sporting events!\n\n• Indoor events: Chess, Carrom, Table Tennis, Badminton, etc.\n• Outdoor events: Cricket, Football, Athletics, Volleyball, Basketball, etc.\n• Small-scale intra-college sports events are also held throughout the year\n• Sports Secretaries: Abhinay Singh & Richa Tripathi\n• Medals and certificates awarded to winners\n\nFor event-specific schedules and registration, contact the sports department.",
    department: "Sports Department",
    email: "tripathiricha300@gmail.com or sabhinay79@gmail.com",
    followUp: ["cultural event", "sports facility", "nss"]
  },
  "aaveg": {
    answer: "🏆 AAVEG is AITD Kanpur's annual sports extravaganza! It features both indoor and outdoor events including cricket, football, volleyball, chess, carrom, badminton, table tennis, and athletics.\n\nContact Sports Secretaries: Abhinay Singh & Richa Tripathi for full event list and schedules.",
    department: "Sports Department",
    email: "tripathiricha300@gmail.com or sabhinay79@gmail.com",
    followUp: ["sports facility", "cultural event"]
  },
  "technical fest": {
    answer: "⚙️ AITD Kanpur hosts exciting technical events and exhibitions where students showcase their innovations, projects, and technical skills.\n\n• Includes project presentations, coding competitions, circuit design events, hackathons, and robotics demos\n• Open for all branches: CS, IT, ECE, ME, Civil, etc.\n• Winners receive certificates and prizes\n• Usually combined with or held alongside SHANKHANAD\n\nFor technical event details, contact the Technical Cell or your department HOD.",
    department: "Technical Cell / Student Council",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["cultural event", "startup", "workshop"]
  },
  "freshers": {
    answer: "🎉 The Freshers' Welcome Program at AITD Kanpur warmly welcomes newly admitted students!\n\n• Orientation sessions are organized to help new students understand the college culture\n• Interactive games, cultural activities, and introductory events\n• Seniors guide freshers about academics, rules, and campus life\n• Usually held in the first few weeks after classes begin\n• Formal welcome by the Director/Principal and faculty\n\nStay tuned to notice boards and college groups for date announcements.",
    department: "Student Affairs Cell",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["anti ragging", "counselling", "hostel"]
  },
  "farewell": {
    answer: "🎓 The Farewell ceremony at AITD Kanpur is a heartfelt event organized by juniors to bid goodbye to the final-year batch.\n\n• Usually held near the end of even semester (April–May)\n• Includes cultural performances, best student awards, memories video, and dinner\n• Theme-based dressing is common\n• 'Mr. & Ms. Farewell' titles are awarded\n\nDetails are announced by the junior batch through college groups.",
    department: "Student Affairs Cell",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["cultural event", "alumni"]
  },
  "workshop": {
    answer: "🔧 AITD Kanpur regularly organizes workshops on cutting-edge topics including:\n\n• Technical workshops: Python, Web Dev, Machine Learning, IoT, PCB Design, AutoCAD\n• Soft skills: Communication, Resume Building, Interview Prep\n• Expert talks by industry professionals and alumni\n• Some workshops offer certificates upon completion\n• Mostly free for AITD students\n\nWatch official notice boards, WhatsApp groups, and department announcements for upcoming workshops.",
    department: "Training & Placement / Academic Departments",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["seminar", "industrial visit", "internship process"]
  },
  "seminar": {
    answer: "📚 Seminars at AITD Kanpur are regularly conducted featuring guest speakers from industry, academia, and government sectors.\n\n• Topics range from technology trends to career guidance and social issues\n• Mandatory attendance for assigned batches\n• Certificates may be provided\n• Both invited expert seminars and student seminars (as part of coursework) are conducted\n\nDepartment notice boards and HODs announce seminar schedules.",
    department: "Academic Departments",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["workshop", "industrial visit", "guest lecture"]
  },
  "guest lecture": {
    answer: "🎤 AITD Kanpur frequently hosts guest lectures by industry experts, researchers, and distinguished alumni.\n\n• Covers topics like AI/ML, entrepreneurship, disability inclusion, government schemes, and more\n• Students gain real-world industry exposure\n• Attendance is generally compulsory\n• Some sessions are open to all departments\n\nAnnouncements are made via notice boards and official WhatsApp/Email communication.",
    department: "Academic Departments",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["seminar", "workshop", "alumni"]
  },
  "industrial visit": {
    answer: "🏭 Industrial visits are organized to expose students to real-world work environments.\n\n• Students visit companies, factories, research centers, and tech parks\n• Usually organized department-wise\n• A nominal fee may be charged\n• Industry interaction and live demonstrations are key highlights\n• Report submission is generally required after the visit\n\nYour respective HOD and the Training & Placement Cell coordinates these visits.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["internship process", "placement drive", "industrial experts"]
  },

  /* ── Placement & Career ── */
  "placement drive": {
    answer: "💼 Placements at AITD Kanpur are coordinated by the Training & Placement Cell (TPC).\n\n• Placement drives are conducted throughout the academic year\n• Eligible students (as per company criteria) receive official notifications via email and notice boards\n• Pre-placement training includes aptitude, soft skills, technical rounds, and mock interviews\n• Companies visiting AITD include IT firms, core engineering companies, and government organizations\n• Students must register with TPC and keep their profiles updated\n\nFor placement-related queries, contact TPC directly.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["internship process", "resume", "higher education"]
  },
  "internship process": {
    answer: "💻 Internship opportunities at AITD Kanpur are managed by the Internship Department.\n\n• Opportunities are circulated via official emails and notice boards\n• Students must follow the Internship Department guidelines while applying\n• Both online (remote) and offline (on-site) internships are supported\n• AKTU mandates a summer internship in specific semesters — ensure compliance\n• Students may also find internships independently and get them approved by the department\n• Internship completion certificates must be submitted to the institution\n\nFor guidance, contact the Internship Cell or your Department HOD.",
    department: "Internship Department",
    email: "internships@aitdkanpur.ac.in",
    followUp: ["placement drive", "industrial visit", "higher education"]
  },
  "gate preparation": {
    answer: "📐 GATE (Graduate Aptitude Test in Engineering) preparation support at AITD:\n\n• Faculty guidance sessions for GATE aspirants\n• AITD encourages students to pursue GATE for higher studies (M.Tech / PSU jobs)\n• Recommended resources: NPTEL lectures, standard textbooks per syllabus\n• Previous year papers are available in the library\n• Students can form study groups with faculty mentor support\n• GATE exam is conducted by IITs/IISc — apply online at gate.iitk.ac.in\n\nSpeak to your branch HOD for branch-specific guidance.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["higher education", "library", "nptel"]
  },
  "higher education": {
    answer: "🎓 For students interested in pursuing higher education after AITD:\n\n• M.Tech: GATE exam score required; NITs, IITs, State Universities\n• MBA: CAT/MAT/XAT entrance exams\n• MCA: NIMCET or state-level exams\n• Government jobs: SSC, UPSC, state PSCs, PSU recruitment via GATE\n• Abroad studies: GRE/TOEFL/IELTS required for USA/UK/Canada\n\nCareer counselling sessions are organized at AITD for guidance. Contact the Career Guidance Cell.",
    department: "Career Guidance Cell",
    email: "careers@aitdkanpur.ac.in",
    followUp: ["gate preparation", "alumni mentorship", "counselling"]
  },
  "startup": {
    answer: "🚀 AITD Kanpur promotes entrepreneurship and innovation among students.\n\n• Students with startup ideas can approach the college's Entrepreneurship / Innovation Cell\n• Guidance on ideation, business models, and funding is provided\n• AKTU supports startups through its AKTU Innovation Hub\n• Students can also apply to Atal Innovation Mission (AIM), Startup India schemes\n• Incubation support and mentorship may be available\n\nContact the Innovation Cell or your department for support.",
    department: "Entrepreneurship / Innovation Cell",
    email: "innovation@aitdkanpur.ac.in",
    followUp: ["technical fest", "workshop", "industrial experts"]
  },
  "industrial experts": {
    answer: "🏢 AITD Kanpur's Industrial Experts panel consists of working professionals who interact with students.\n\n• Experts share industry exposure, work-life experience, and career guidance\n• Sessions are organized as guest lectures, panel discussions, and mentoring meets\n• Topics include latest technology trends, industry best practices, and career paths\n• Students get a chance to network with professionals\n\nThese sessions are usually announced by the Training & Placement Cell.",
    department: "Industry Interaction Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "internship process", "industrial visit"]
  },
  "resume": {
    answer: "📄 Resume building guidance at AITD:\n\n• Training & Placement Cell conducts resume workshops\n• Key sections: Contact info, Education, Skills, Projects, Internships, Achievements, Certifications\n• Keep resume to 1 page for freshers\n• Use clean templates — avoid fancy designs for core engineering roles\n• Include AKTU enrollment number and percentage clearly\n• Get your resume reviewed by TPC or faculty mentors before applying\n\nVisit the TPC office for personal guidance.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "internship process", "higher education"]
  },
  "nptel": {
    answer: "🎯 NPTEL (National Programme on Technology Enhanced Learning) courses are available online.\n\n• AITD encourages students to take NPTEL online certification courses\n• Exams are conducted at registered NPTEL exam centers\n• Certifications from IITs/IISc recognized by AKTU and employers\n• Access at: nptel.ac.in\n• Students can earn academic credit for NPTEL courses as per AKTU guidelines\n• Particularly useful for GATE preparation and skill development",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "NPTEL Courses": "https://nptel.ac.in", "NPTEL Exams": "https://examina.in" },
    followUp: ["gate preparation", "workshop", "online learning"]
  },
  "online learning": {
    answer: "💻 Online learning resources recommended at AITD Kanpur:\n\n• NPTEL: nptel.ac.in — Free courses from IITs/IISc\n• SWAYAM: swayam.gov.in — Government e-learning platform\n• AKTU e-Pathshala: Online study material\n• Coursera, edX: For international certifications\n• YouTube educational channels for engineering topics\n• AKTU ERP portal for official study materials\n\nMany of these count towards academic credit.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "NPTEL": "https://nptel.ac.in", "SWAYAM": "https://swayam.gov.in", "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["nptel", "library", "gate preparation"]
  },

  /* ── Academics ── */
  "exam schedule": {
    answer: "📅 Examination Schedule at AITD Kanpur (AKTU affiliated):\n\n• Odd Semester (1st, 3rd, 5th, 7th) exams: February – March\n• Even Semester (2nd, 4th, 6th, 8th) exams: July – August\n• Internal/Sessional exams: As per college academic calendar\n• Practical exams: Near end of each semester\n• Date sheets are released by AKTU and displayed on notice boards & ERP portal\n\nAlways check the official AKTU ERP for the latest date sheet.",
    department: "Examination / Academic Department",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU Academic Calendar": "https://aktu.ac.in/pdfs/Academic_Calender.pdf", "AKTU ERP / Date Sheet": "https://erp.aktu.ac.in" },
    followUp: ["attendance policy", "backlog", "result"]
  },
  "attendance policy": {
    answer: "📊 Attendance Policy at AITD Kanpur (AKTU norms):\n\n• Minimum 75% attendance is mandatory in each subject\n• Below 75%: Student may be detained and not allowed to appear in end-semester exams\n• Medical leaves: A leave application must be submitted with medical proof within 7 days\n• Attendance is calculated subject-wise, not overall\n• Faculty takes attendance every class — proxy strictly prohibited\n• Attendance shortfall can affect scholarship and hostel eligibility\n\nCheck your attendance regularly on the AKTU ERP portal.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["exam schedule", "result", "backlog"]
  },
  "result": {
    answer: "📊 Exam Results at AITD Kanpur:\n\n• Results are declared by AKTU on the official AKTU website and ERP portal\n• After declaration, students can view marksheet/grade card on ERP\n• Odd semester results: Usually in April–May\n• Even semester results: Usually in September–October\n• Internal marks are added by AITD to the final result\n• For result-related queries or discrepancies, contact the Examination Cell\n\nKeep your AKTU enrollment number handy.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU Result Portal": "https://erp.aktu.ac.in", "AKTU Website": "https://aktu.ac.in" },
    followUp: ["grade card", "backlog", "revaluation"]
  },
  "grade card": {
    answer: "🎓 Grade Cards at AITD / AKTU:\n\n• Grade cards (marksheets) are issued by AKTU after exam results\n• Available for download/view on AKTU ERP portal\n• Physical marksheets can be collected from the college admin office\n• Grade scale: O (Outstanding 91-100), A+ (81-90), A (71-80), B+ (61-70), B (51-60), C (41-50), F (Fail)\n• SGPA and CGPA are calculated based on credit-weighted grades\n\nFor original marksheet or duplicate copy, contact the Exam Cell with a formal application.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["result", "backlog", "revaluation"]
  },
  "backlog": {
    answer: "📚 Backlog / Back Paper Policy at AITD (AKTU):\n\n• If a student fails a subject (gets 'F' grade), they must appear in the back exam\n• Back paper exams are conducted alongside regular semester exams\n• Students must fill the back exam form and pay fees within the announced dates\n• Maximum attempts: As per AKTU guidelines (usually up to the course duration + 2 years)\n• Focus on understanding the subject — faculty guidance is available\n• Backlog can affect placement eligibility and scholarship\n\nContact the Examination Cell for back exam form and schedule.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU Back Exam": "https://erp.aktu.ac.in" },
    followUp: ["result", "revaluation", "counselling"]
  },
  "revaluation": {
    answer: "📝 Re-evaluation / Re-checking Process at AITD (AKTU):\n\n• Students unsatisfied with their result can apply for re-evaluation\n• Types: Answer sheet re-checking (scrutiny) or full re-evaluation\n• Forms and fees must be submitted within the deadline after result declaration\n• Apply through AKTU ERP portal\n• Fee: As per AKTU rate card (subject to change each year)\n• Result update takes 4–8 weeks after application\n\nContact the Examination Cell for guidance on the process.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["result", "grade card", "backlog"]
  },
  "syllabus": {
    answer: "📖 Syllabus at AITD Kanpur follows the AKTU (Dr. A.P.J. Abdul Kalam Technical University) curriculum.\n\n• Syllabus is available on the AKTU website for all branches and years\n• Department notice boards also display updated syllabi\n• New syllabus may be introduced for odd/even batches — check your batch year\n• Faculty distribute unit-wise plans at semester start\n• Important topics and expected question patterns are shared by faculty\n\nDownload your branch-specific syllabus from the AKTU official website.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "AKTU Syllabus": "https://aktu.ac.in/syllabus.aspx", "AKTU Website": "https://aktu.ac.in" },
    followUp: ["exam schedule", "nptel", "result"]
  },
  "practical exam": {
    answer: "🔬 Practical Exams at AITD Kanpur:\n\n• Conducted at the end of each semester in respective labs\n• External examiner (from another college) evaluates along with internal faculty\n• Students must bring lab record/file, practical journal, and ID card\n• Viva voce (oral questions) is part of practical exam\n• Lab attendance must be ≥75% to be eligible\n• Practical marks are internal marks uploaded to AKTU\n\nFor lab schedules, coordinate with your respective subject lab faculty.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["exam schedule", "attendance policy", "lab"]
  },
  "project submission": {
    answer: "🛠️ Project Submission Guidelines at AITD Kanpur:\n\n• Final Year Project (FYP): Allocated in 7th semester, submitted & presented in 8th semester\n• Minor Projects: Usually in 5th/6th semester\n• 3 copies of project report must be submitted (formatted as per AKTU norms)\n• A project synopsis must be approved by guide faculty before starting\n• Evaluation: Continuous assessment + Final viva by internal + external examiner\n• Anti-plagiarism check may be required\n• Students must maintain a logbook signed by their guide weekly\n\nFor templates and submission deadlines, check with your department.",
    department: "Academic / Project Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["seminar", "industrial visit", "exam schedule"]
  },
  "aktu": {
    answer: "🏛️ AKTU (Dr. A.P.J. Abdul Kalam Technical University) is the affiliating university of AITD Kanpur.\n\n• Full Name: Dr. A.P.J. Abdul Kalam Technical University, Lucknow\n• Formerly known as UPTU (Uttar Pradesh Technical University)\n• All AITD degrees, marksheets, and certificates are issued by AKTU\n• AKTU ERP is used for enrollment, results, fee payment, and exam forms\n• Important AKTU deadlines must be followed for exam form, fee, etc.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "AKTU Official Website": "https://aktu.ac.in", "AKTU ERP Portal": "https://erp.aktu.ac.in" },
    followUp: ["exam schedule", "result", "admission"]
  },

  /* ── Administration & Documents ── */
  "admission": {
    answer: "📋 Admission Process to AITD Kanpur:\n\n• Eligibility: 10+2 with Physics, Chemistry, Maths (for B.Tech)\n• Admission via: UPSEE / JEECUP score (for AKTU colleges)\n• Reserved seats for persons with disabilities (PwD) — AITD specializes in divyangjan students\n• Documents needed: 10th & 12th marksheets, UPSEE rank card, Category certificate (SC/ST/OBC/PwD), Aadhar card, photographs\n• Fee payment via online mode after allotment\n• Contact the Admission Cell for lateral entry (B.Tech 2nd year) details\n\nOfficial AKTU counselling process — check aktu.ac.in for schedule.",
    department: "Admission Cell",
    email: "admissions@aitdkanpur.ac.in",
    links: { "AKTU Admission": "https://aktu.ac.in", "UPSEE": "https://upsee.nic.in" },
    followUp: ["fee structure", "disability support", "hostel"]
  },
  "fee structure": {
    answer: "💰 Fee Structure at AITD Kanpur (Approximate — verify with admin for current year):\n\n• B.Tech Tuition Fee: As per AKTU/State Government fee regulation\n• PwD (Divyang) students may receive fee concession/waiver under government schemes\n• Fee is paid semester-wise via online mode (AKTU ERP / Demand Draft)\n• Additional charges: Development fee, exam fee, library fee, etc.\n• Late fee penalty applies if paid after the deadline\n• Fee receipts must be preserved for scholarship/document purposes\n\nContact the Accounts Section for exact current fee details.",
    department: "Accounts / Admin Section",
    email: "accounts@aitdkanpur.ac.in",
    followUp: ["scholarship", "admission", "bonafide"]
  },
  "scholarship": {
    answer: "🎓 Scholarship Opportunities for AITD Kanpur Students:\n\n• National Scholarship Portal (NSP): scholarships.gov.in — Central government scholarships\n• UP State Scholarship: scholarship.up.gov.in — For SC/ST/OBC/General EWS categories\n• PwD Scholarship: Special scholarship for persons with disabilities (Divyang students)\n• Post-Matric Scholarship: For SC/ST students\n• AKTU Merit Scholarship: For top-performing students\n• Private scholarships: Many organizations offer scholarships for divyangjan\n\nApply before deadlines — usually Sept–Nov for UP scholarships. Maintain 75% attendance to stay eligible.",
    department: "Scholarship Cell / Student Affairs",
    email: "scholarship@aitdkanpur.ac.in",
    links: { "National Scholarship Portal": "https://scholarships.gov.in", "UP Scholarship": "https://scholarship.up.gov.in" },
    followUp: ["fee structure", "disability support", "equal opportunity"]
  },
  "bonafide": {
    answer: "📄 Bonafide Certificate at AITD Kanpur:\n\n• A bonafide certificate certifies that you are a bona fide student of AITD\n• Required for: Bank account, railway concession, scholarship, loan, hostel, etc.\n• How to get:\n  1. Submit a written application to the Admin/College Office\n  2. Mention purpose of the certificate\n  3. Attach fee slip of current semester\n  4. Usually issued within 2–3 working days\n• No fee for first copy; nominal charge for additional copies",
    department: "Admin / Academic Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["character certificate", "migration certificate", "id card"]
  },
  "migration certificate": {
    answer: "📤 Migration Certificate / TC (Transfer Certificate) at AITD Kanpur:\n\n• Required when transferring to another university/institution\n• Documents needed: Application form, No-Dues clearance from all departments, Library NOC, Hostel NOC (if applicable), Fee clearance\n• Submit application to the Admin Office with reason for migration\n• Processing time: 7–14 working days\n• TC is issued after AKTU approval in some cases\n• Note: TC cancels your enrollment at AITD permanently",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["bonafide", "character certificate", "admission"]
  },
  "character certificate": {
    answer: "📜 Character Certificate at AITD Kanpur:\n\n• Certifies your moral character and conduct during the course of study\n• Required for: Jobs, higher studies, government services, etc.\n• Submit written application to the Admin/Principal's office\n• Must have no disciplinary action or pending dues\n• Issued within 3–5 working days\n• Signed by the Principal/Director",
    department: "Admin / Principal's Office",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["bonafide", "migration certificate", "id card"]
  },
  "id card": {
    answer: "🪪 Student ID Card at AITD Kanpur:\n\n• Issued at time of admission\n• Required for: Campus entry, library, exams, travel concession, etc.\n• For lost/damaged ID: Apply to Admin Section with Rs. 50–100 duplicate fee\n• Carry your ID card at all times on campus\n• ID cards are renewed each academic year\n• Smart cards may include library access in some cases",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["bonafide", "library", "anti ragging"]
  },
  "principal": {
    answer: "🎓 AITD Kanpur Leadership:\n\n• Dr. Ambedkar Institute of Technology for Divyangjan is headed by a Director/Principal\n• The institution is under the Department of Social Welfare, Government of Uttar Pradesh\n• The Director oversees all academic and administrative activities\n• For major grievances, disciplinary matters, or important requests — the Director's Office is the final authority\n• Official communication to the Director must be via written application submitted to the admin office",
    department: "Director's Office",
    email: "director@aitdkanpur.ac.in",
    followUp: ["grievance", "anti ragging", "counselling"]
  },
  "grievance": {
    answer: "⚖️ Student Grievance Redressal at AITD Kanpur:\n\n• Students can formally submit grievances related to academics, administration, or campus issues\n• Process:\n  1. First raise the issue with your subject teacher / class counsellor\n  2. If unresolved → Department Head (HOD)\n  3. If still unresolved → Grievance Redressal Cell / Dean of Student Affairs\n  4. Extreme cases → Director's Office\n• Anonymous complaints are also accepted in some cases\n• Anti-ragging, sexual harassment (ICC), and disability discrimination complaints have separate dedicated cells",
    department: "Grievance Redressal Cell",
    email: "grievance@aitdkanpur.ac.in",
    followUp: ["anti ragging", "icc", "counselling", "principal"]
  },
  "departments": {
    answer: "🏛️ Academic Departments at AITD Kanpur (AKTU affiliated B.Tech programs):\n\n• Computer Science & Engineering (CSE)\n• Information Technology (IT)\n• Electronics & Communication Engineering (ECE)\n• Electrical Engineering (EE)\n• Mechanical Engineering (ME)\n• Civil Engineering (CE)\n• Applied Sciences (Physics, Chemistry, Maths)\n\nEach department has its own HOD, faculty, and labs. AITD specializes in inclusive education for students with disabilities across all branches.",
    department: "Academic Section",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["syllabus", "lab", "admission"]
  },

  /* ── Student Support ── */
  "counselling": {
    answer: "💚 Student Counselling Support at AITD Kanpur:\n\n• A dedicated counselling team is available for students facing mental, emotional, or personal challenges\n• Academic stress, exam anxiety, peer pressure, family issues — all topics are welcome\n• Sessions are completely confidential\n• Students can reach the counselling team directly via WhatsApp\n• No appointment needed for emergency support\n• The counselling team also supports students with disability-related challenges\n\nYour mental health matters — don't hesitate to reach out! 💙",
    department: "Counselling Cell",
    whatsapp: "https://wa.me/919415838507 or https://wa.me/917460015213",
    followUp: ["anti ragging", "disability support", "equal opportunity"]
  },
  "anti ragging": {
    answer: "🛡️ Anti-Ragging Policy at AITD Kanpur:\n\n• Ragging is STRICTLY PROHIBITED on campus — zero tolerance policy\n• Strict action as per UGC/AKTU guidelines and Indian Penal Code\n• Any form of ragging — physical, verbal, online, or group pressure — is punishable\n• Immediate steps if you face ragging:\n  1. Contact the Anti-Ragging Committee immediately\n  2. Call the national Anti-Ragging Helpline: 1800-180-5522 (toll-free)\n  3. Report online: www.antiragging.in\n• Accused students face suspension, expulsion, or legal action\n• Freshers are especially protected during initial months",
    department: "Anti-Ragging Committee",
    email: "antiragging@aitdkanpur.ac.in",
    links: { "Anti-Ragging Portal": "https://www.antiragging.in", "UGC Anti-Ragging": "https://www.ugc.ac.in" },
    followUp: ["counselling", "grievance", "freshers"]
  },
  "icc": {
    answer: "⚖️ Internal Complaints Committee (ICC) — POSH Act at AITD Kanpur:\n\n• The ICC handles complaints related to sexual harassment of women at the workplace/institution\n• As per the Prevention of Sexual Harassment (POSH) Act, 2013\n• Any student, staff, or faculty can file a complaint\n• Complaints are treated with utmost confidentiality\n• ICC ensures fair, time-bound inquiry within 90 days\n• False complaints are also taken seriously\n\nFor complaints or queries, contact the ICC through the Admin Office or any ICC member.",
    department: "Internal Complaints Committee (ICC)",
    email: "icc@aitdkanpur.ac.in",
    followUp: ["grievance", "anti ragging", "counselling"]
  },
  "equal opportunity": {
    answer: "♿ Equal Opportunity Cell at AITD Kanpur:\n\n• AITD Kanpur is a specially established institute for Divyangjan (persons with disabilities)\n• The Equal Opportunity Cell ensures:\n  - Accessible infrastructure for PwD students\n  - Reservation policy implementation (5% PwD reservation in AKTU colleges)\n  - Special academic support and exam accommodations for PwD students\n  - Anti-discrimination policies\n  - Awareness programs about disability rights\n• Students can raise disability-related academic or administrative issues here",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "scholarship", "counselling"]
  },
  "disability support": {
    answer: "♿ Disability Support at AITD Kanpur (Divyangjan Focus):\n\n• AITD is India's specialized engineering college for students with disabilities\n• Support provided:\n  - Scribes (writers) for visually impaired & physically challenged students in exams\n  - Extra time in exams as per UGC/AKTU norms\n  - Accessible classrooms, ramps, special washrooms\n  - Assistive technology & adaptive learning tools\n  - Priority accommodation in hostel\n  - Special scholarship under government PwD schemes\n• All types of disabilities are accommodated: visual, hearing, locomotor, intellectual, etc.\n\nPlease register with the Equal Opportunity Cell to avail these benefits.",
    department: "Equal Opportunity Cell / Admin",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["scholarship", "equal opportunity", "counselling"]
  },
  "nss": {
    answer: "🤝 NSS (National Service Scheme) at AITD Kanpur:\n\n• NSS is a Central Government scheme promoting social service among students\n• Activities: Blood donation drives, cleanliness campaigns (Swachh Bharat), tree plantation, rural service, disaster relief\n• NSS volunteers get credit and a certificate from the Ministry of Youth Affairs\n• NSS camp is organized once a year (7-day special camp)\n• 240 hours of service required over 2 years for the NSS certificate\n• Participation in NSS is voluntary but encouraged\n\nContact the NSS Program Officer (PO) for registration.",
    department: "NSS Cell",
    email: "nss@aitdkanpur.ac.in",
    followUp: ["ncc", "sports", "cultural event"]
  },
  "ncc": {
    answer: "🎖️ NCC (National Cadet Corps) at AITD Kanpur:\n\n• NCC trains students in discipline, leadership, and national service\n• Certificate courses: NCC 'A', 'B', 'C' certificates\n• Activities: Parade, drill, shooting, camping, adventure, republic day contingent\n• NCC 'C' certificate holders get direct entry / reservation in Army, Navy, Air Force\n• Also helpful in government job selection\n• NCC participation is voluntary but adds great value to the resume\n\nContact the NCC ANO (Associate NCC Officer) at AITD for enrollment.",
    department: "NCC Cell",
    email: "ncc@aitdkanpur.ac.in",
    followUp: ["nss", "sports", "cultural event"]
  },
  "iic": {
    answer: "💡 IIC (Institution's Innovation Council) at AITD Kanpur:\n\n• Set up under MIC (Ministry of Education's Innovation Cell)\n• Promotes innovation, entrepreneurship, and startup culture among students\n• Organizes innovation challenges, hackathons, ideathons\n• Connects students to AKTU Innovation Hub and national-level competitions\n• Students can get mentoring for their ideas and projects\n• IIC activities are counted in NIRF ranking\n\nContact the IIC Convener (faculty) for joining and participating.",
    department: "IIC / Innovation Cell",
    email: "innovation@aitdkanpur.ac.in",
    followUp: ["startup", "technical fest", "workshop"]
  },

  /* ── Alumni ── */
  "alumni": {
    answer: "🎓 AITD Kanpur Alumni Network:\n\n• Alumni are encouraged to stay connected with their alma mater\n• Alumni can mentor current students, support placements, and contribute to college growth\n• For all alumni-related queries — reunion events, alumni registration, mentorship:\n\nContact the Alumni Relations Cell directly.",
    department: "Alumni Relations Cell",
    email: "aloksanu835@gmail.com",
    followUp: ["alumni mentorship", "placement drive", "cultural event"]
  },
  "alumni mentorship": {
    answer: "🤝 Alumni Mentorship Program at AITD Kanpur:\n\n• One-on-one mentorship sessions with experienced AITD alumni\n• Mentors from industry, government, and academia\n• Guidance on career paths, higher studies, job applications, interviews\n• Students can request a session by providing:\n  - Name, Roll Number, Department, Year\n  - Area of guidance needed\n  - Preferred date/time\n• Especially helpful for final-year students and those exploring career options",
    department: "Alumni Mentorship Cell",
    email: "aloksanu835@gmail.com",
    followUp: ["alumni", "higher education", "placement drive"]
  },

  /* ── Campus Facilities ── */
  "hostel": {
    answer: "🏠 Hostel Facilities at AITD Kanpur:\n\n• Separate hostel facilities for boys and girls (divyangjan-friendly infrastructure)\n• Ground-floor rooms and accessible facilities for physically challenged students\n• Facilities: Study room, mess/dining, Wi-Fi (limited), 24/7 security, warden support\n• Hostel allotment is based on distance from college and availability\n• Out-station students are given priority\n• Hostel fee includes accommodation + mess charges\n• Students must follow hostel rules; violation leads to disciplinary action\n\nApply for hostel through the Admin Office at time of admission.",
    department: "Hostel Administration",
    email: "hostel@aitdkanpur.ac.in",
    followUp: ["canteen", "wifi", "disability support"]
  },
  "library": {
    answer: "📚 AITD Kanpur Central Library:\n\n• Large collection of textbooks, reference books, journals, and e-resources\n• Separate sections for engineering, sciences, humanities, and competitive exams\n• Reading room available — quiet study environment\n• Book issue: Students can borrow 2–3 books at a time\n• Library timings: Monday–Saturday, 9 AM to 5 PM (may vary)\n• Digital library access to NPTEL, AKTU e-Pathshala\n• Librarian assistance available for research and reference\n• Overdue books: Fine charged per day\n• Student ID mandatory to enter and borrow books",
    department: "Library",
    email: "library@aitdkanpur.ac.in",
    followUp: ["lab", "gate preparation", "nptel"]
  },
  "canteen": {
    answer: "🍽️ AITD Kanpur College Canteen:\n\n• On-campus canteen serving breakfast, lunch, snacks, and beverages\n• Hygienic and affordable meals for all students\n• Menu includes both veg and non-veg options\n• Canteen is accessible (divyangjan-friendly)\n• Timings: Generally 8 AM – 6 PM on working days\n• Special dietary needs can be communicated to the canteen staff\n\nFor canteen-related feedback or issues, contact the Students' Union or Admin.",
    department: "Admin / Students Union",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["hostel", "sports facility", "medical"]
  },
  "wifi": {
    answer: "📶 Wi-Fi Connectivity at AITD Kanpur:\n\n• Campus Wi-Fi is available in academic blocks and hostel (limited coverage)\n• Students get login credentials via their enrollment number\n• For Wi-Fi connectivity issues: Contact the IT Department or the Network Admin\n• NKN (National Knowledge Network) or BSNL connectivity may be available\n• Fair usage policy applies\n• High-bandwidth activities (streaming, gaming) may be restricted\n\nFor password reset or connectivity issues, visit the IT office.",
    department: "IT Department",
    email: "it@aitdkanpur.ac.in",
    followUp: ["lab", "library", "online learning"]
  },
  "transport": {
    answer: "🚌 Transport Facility at AITD Kanpur:\n\n• College bus/transport is available for day scholars from select city routes\n• Bus timings are fixed — students must board on time\n• Transport fee is charged separately and paid at semester start\n• For students with mobility impairments: Special arrangements may be made — contact admin\n• AITD is also accessible by auto-rickshaw and city buses from Kanpur city center\n• Nearest railway station: Kanpur Central (LKO-CNB line)\n\nFor transport registration or route queries, contact the Admin Office.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["hostel", "disability support", "admission"]
  },
  "medical": {
    answer: "🏥 Medical Facilities at AITD Kanpur:\n\n• A medical room / first-aid facility is available on campus\n• Medical staff or a visiting doctor provides basic healthcare\n• For emergencies: Call the warden or security immediately\n• Nearest hospitals in Kanpur city are accessible\n• Health insurance for students: Check with admin if AITD has a group scheme\n• For disability-related medical certificates, students should maintain updated medical records\n• Keep your health card/Aadhar-linked health ID ready",
    department: "Admin / Medical Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["counselling", "disability support", "hostel"]
  },
  "lab": {
    answer: "🔬 Laboratory Facilities at AITD Kanpur:\n\n• State-of-the-art labs for each department:\n  - Computer Labs: Desktop PCs, programming software, internet access\n  - Electronics Lab: Oscilloscopes, function generators, CROs\n  - Electrical Lab: Machines, transformers, power electronics equipment\n  - Mechanical Workshop: Lathe machines, welding, fabrication tools\n  - Civil Survey Lab: Surveying instruments\n  - Chemistry & Physics Labs: Standard equipment\n• Labs are accessible and divyangjan-friendly\n• Lab timings: As per timetable and extended hours for project work\n• Students must follow lab safety rules strictly",
    department: "Respective Departments",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["library", "project submission", "practical exam"]
  },
  "sports facility": {
    answer: "⚽ Sports Facilities at AITD Kanpur:\n\n• AITD has a large college ground for outdoor sports\n• Facilities include: Cricket ground, football field, volleyball court, badminton court\n• Indoor sports: Table tennis, chess, carrom (in indoor recreation area)\n• Equipment can be borrowed from the sports department\n• Students with physical disabilities are encouraged to participate in inclusive sports\n• College is affiliated with AKTU for inter-university sports competitions\n\nContact Sports Secretaries for equipment booking and event schedules.",
    department: "Sports Department",
    email: "tripathiricha300@gmail.com or sabhinay79@gmail.com",
    followUp: ["sports", "nss", "cultural event"]
  },
  "computer lab": {
    answer: "💻 Computer Labs at AITD Kanpur:\n\n• Multiple computer labs available with updated hardware\n• Software installed: Windows OS, MS Office, C/C++, Java, Python IDE, MATLAB, AutoCAD, etc.\n• High-speed internet access (limited per session)\n• Open for students during academic hours and sometimes extended hours\n• Bring your student ID to access lab\n• For accessing labs outside class hours, permission from HOD may be required\n• Special accessibility software available for visually impaired students (NVDA, JAWS screen readers)",
    department: "Computer Science / IT Department",
    email: "cse@aitdkanpur.ac.in",
    followUp: ["lab", "wifi", "online learning"]
  },

  /* ── Extra Specific Tokens ── */
  "fee payment": {
    answer: "💳 Fee Payment Process at AITD Kanpur:\n\n• Fee is paid semester-wise (twice a year)\n• Payment modes:\n  - Online via AKTU ERP portal (preferred)\n  - Demand Draft in favor of 'AITD Kanpur'\n  - SBI Collect portal (if applicable)\n• Late fee: Additional fine after the deadline date\n• After payment, download the fee receipt immediately from ERP\n• PwD students should check for fee concession/waiver eligibility\n• For fee correction or issues, contact the Accounts Section",
    department: "Accounts Section",
    email: "accounts@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["fee structure", "scholarship", "bonafide"]
  },
  "exam form": {
    answer: "📝 Exam Form at AITD / AKTU:\n\n• Exam form must be filled before every end-semester examination\n• Done online via AKTU ERP portal within the deadline\n• Fee must be paid to confirm the form\n• Students with backlogs must also fill back exam forms separately\n• Missing the deadline = not allowed to appear in exams\n• Check your ERP account regularly for exam form notifications\n• Minimum 75% attendance required to be eligible to fill exam form",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["exam schedule", "attendance policy", "backlog"]
  },
  "enrollment": {
    answer: "🔢 Enrollment / Registration at AITD (AKTU):\n\n• Enrollment number is issued by AKTU after successful admission\n• Used for: Exam forms, results, ERP login, ID card, marksheets\n• If enrollment number not received: Contact the Admin Section or check AKTU ERP\n• Students must complete AKTU online enrollment within the first month of admission\n• First-year students get temporary enrollment initially, permanent enrollment after verification\n\nFor enrollment-related issues, contact the Admin Section immediately.",
    department: "Admin / Academic Section",
    email: "admin@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["id card", "aktu", "admission"]
  },
  "student council": {
    answer: "🏛️ Student Council / Union at AITD Kanpur:\n\n• The Student Council represents student interests and organizes various events\n• Positions: President, Vice-President, General Secretary, Cultural Secretary, Sports Secretary, Technical Secretary\n• Elections are held annually (AKTU guidelines)\n• Student Council coordinates with management on canteen, hostel, academics\n• Organize cultural and sports events in collaboration with respective departments\n\nFor joining or contacting the student council, check notice boards for contact details.",
    department: "Student Council",
    email: "studentcouncil@aitdkanpur.ac.in",
    followUp: ["cultural event", "sports", "grievance"]
  },
  "iqac": {
    answer: "📋 IQAC (Internal Quality Assurance Cell) at AITD Kanpur:\n\n• IQAC monitors and improves academic quality standards\n• Coordinates NAAC accreditation activities\n• Ensures implementation of quality benchmarks in teaching, research, and administration\n• Collects student feedback on faculty and curriculum\n• Student feedback is anonymous and taken seriously\n• IQAC also helps prepare Annual Quality Assurance Report (AQAR)",
    department: "IQAC",
    email: "iqac@aitdkanpur.ac.in",
    followUp: ["grievance", "principal", "academic"]
  },
  "naac": {
    answer: "🏆 NAAC (National Assessment and Accreditation Council):\n\n• AITD Kanpur works toward NAAC accreditation for quality certification\n• NAAC accreditation validates the quality of education and infrastructure\n• Graded from 'A++' to 'C' — higher grade = better quality recognition\n• Students benefit through better placement, scholarship, and recognition\n• IQAC at AITD coordinates NAAC activities\n\nFor information on AITD's current NAAC status, contact the IQAC office.",
    department: "IQAC",
    email: "iqac@aitdkanpur.ac.in",
    followUp: ["iqac", "principal"]
  },
  "time table": {
    answer: "📅 Class Timetable at AITD Kanpur:\n\n• Timetable is prepared department-wise for each semester\n• Displayed on department notice boards and shared by faculty at semester start\n• Timetable includes theory classes, labs, and tutorials\n• Changes in schedule are communicated via notice boards or class representatives (CRs)\n• Students should inform their CR of any timetable issues\n• Practical and lab sessions have fixed time slots as per AKTU norms",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["attendance policy", "exam schedule", "practical exam"]
  },
  "class representative": {
    answer: "🙋 Class Representative (CR) at AITD Kanpur:\n\n• Each class elects a CR and a Deputy CR at semester start\n• CR is the bridge between students and faculty/administration\n• Responsibilities: Circulating information, collecting assignments, reporting attendance issues, organizing class meetings\n• CRs represent the class in department meetings\n• Being a CR enhances leadership skills and resume\n\nFor CR elections or replacing a CR, contact the Class Teacher / HOD.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["student council", "grievance", "attendance policy"]
  },
  "leave application": {
    answer: "📋 Leave Application at AITD Kanpur:\n\n• For planned leaves: Submit a written application to your Class Teacher / HOD in advance\n• For medical leaves: Submit application within 7 days with medical certificate\n• Format: Date, To (HOD/Principal), Subject, Reason, Dates of leave, Your name & roll number\n• Excessive leaves affect attendance percentage — ensure minimum 75% is maintained\n• Long leaves (>7 days): May require Principal's approval\n• Festival/exam leaves: Announced officially by the college",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["attendance policy", "medical", "bonafide"]
  },
  "no dues": {
    answer: "✅ No Dues Certificate at AITD Kanpur:\n\n• Required at the time of graduation, TC, migration, or certain official purposes\n• No Dues means: No pending fee, no pending library books, no hostel dues, no lab equipment pending\n• Process: Collect No Dues form from Admin, get signatures from:\n  - Library, Lab (each department), Hostel (if applicable), Accounts Section, HOD\n• Submit the completed form to Admin Office\n• Clearance is processed within 3–7 working days",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["migration certificate", "character certificate", "hostel"]
  },
  "degree certificate": {
    answer: "🎓 Degree Certificate at AITD Kanpur:\n\n• B.Tech Degree Certificate is issued by AKTU (not by AITD directly)\n• Issued at AKTU Convocation ceremony\n• Requirements: All semester exams cleared, no pending backlogs, No Dues clearance from AITD\n• Provisional degree certificate: Available from AKTU ERP after passing all semesters\n• Convocation is held annually by AKTU in Lucknow\n• For duplicate degree (lost), apply to AKTU with affidavit and fee payment\n\nFor status and procedure, contact AKTU directly or through the AITD Exam Cell.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU Convocation": "https://aktu.ac.in" },
    followUp: ["result", "no dues", "alumni"]
  },
  "railway concession": {
    answer: "🚆 Railway Concession for Students at AITD Kanpur:\n\n• Students get 50% concession on train travel (non-reserved/second class)\n• Concession Certificate issued by AITD Admin Section\n• Required documents: Bonafide certificate, ID card, application form\n• Student Railway Concession Card (issued by Indian Railways): Valid for a specified route\n• Renewable each academic year\n• For divyangjan students: Additional concession may apply as per Indian Railways PwD policy\n\nContact the Admin Office with your details for the concession form.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["bonafide", "disability support", "transport"]
  },
  "bank account": {
    answer: "🏦 Student Bank Account at AITD Kanpur:\n\n• A bank account is required for scholarship credits and fee payment\n• Bonafide certificate + ID card required to open a student account\n• Recommended banks near campus: SBI, Bank of Baroda, PNB, or any nationalized bank\n• For scholarship: Ensure your bank account is Aadhaar-linked and IFSC code is updated on NSP\n• Zero-balance student accounts available at most PSU banks\n\nContact Admin for the bonafide certificate needed to open the account.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["scholarship", "fee payment", "bonafide"]
  },
  "anti discrimination": {
    answer: "⚖️ Anti-Discrimination Policy at AITD Kanpur:\n\n• AITD is committed to zero discrimination on grounds of:\n  - Disability (as mandated by RPWD Act 2016)\n  - Caste, Religion, Gender, Language, or Economic background\n• Any act of discrimination against divyangjan students is a legal offense\n• Students facing discrimination can report to:\n  - Equal Opportunity Cell\n  - Grievance Redressal Cell\n  - The Director's Office\n• AITD ensures reasonable accommodation for all PwD students\n\nYour rights are protected — report any violation immediately.",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "equal opportunity", "grievance"]
  },
  "assistive technology": {
    answer: "🖥️ Assistive Technology at AITD Kanpur (for Divyangjan Students):\n\n• Screen readers: NVDA, JAWS (for visually impaired students)\n• Braille materials may be available for certain subjects\n• Hearing loop systems / sign language interpreters (where applicable)\n• Accessible computers with special input devices\n• Magnification software for low-vision students\n• Text-to-speech and speech-to-text tools for academic support\n• Voice-activated technology where infrastructure permits\n\nContact the Equal Opportunity Cell to request specific assistive technology support.",
    department: "Equal Opportunity Cell / IT Department",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "computer lab", "lab"]
  },
  "rpwd act": {
    answer: "⚖️ RPWD Act 2016 (Rights of Persons with Disabilities Act):\n\n• The Rights of Persons with Disabilities Act, 2016 is the landmark Indian law protecting PwD rights\n• Key provisions relevant to AITD students:\n  - 5% reservation in government educational institutions\n  - Reasonable accommodation in exams and academics\n  - Accessible infrastructure mandatory\n  - Anti-discrimination in employment and education\n  - 21 categories of disabilities now recognized\n• AITD as an institute for Divyangjan is fully governed by this Act\n\nFor rights-related queries, contact the Equal Opportunity Cell.",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "equal opportunity", "scholarship"]
  },
  "career guidance": {
    answer: "🧭 Career Guidance at AITD Kanpur:\n\n• The Training & Placement Cell (TPC) provides holistic career guidance\n• Sessions cover:\n  - Career path selection (Industry / Government / Research / Higher Studies)\n  - Interview preparation, group discussions, personal interviews\n  - Resume and LinkedIn profile building\n  - Competitive exam guidance (GATE, SSC, UPSC, PSUs)\n• Alumni mentors are available for one-on-one career sessions\n• Industry expert talks on current job market trends\n\nAttend TPC sessions regularly — announced via department and college groups.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "higher education", "alumni mentorship"]
  },
  "meditation yoga": {
    answer: "🧘 Wellness Activities at AITD Kanpur:\n\n• AITD encourages holistic student well-being\n• Yoga and meditation sessions may be organized as part of NSS activities or special health programs\n• International Yoga Day (June 21) is observed on campus\n• Mental wellness programs are organized by the Counselling Cell\n• Students are encouraged to maintain physical health through sports participation\n\nFor wellness programs, contact the NSS Cell or the Counselling Cell.",
    department: "NSS Cell / Counselling Cell",
    email: "nss@aitdkanpur.ac.in",
    followUp: ["nss", "counselling", "sports"]
  },
  "government schemes": {
    answer: "🏛️ Government Schemes for Students at AITD Kanpur:\n\n• Scholarship schemes:\n  - UP State Scholarship (Post-Matric)\n  - National Scholarship Portal schemes\n  - PwD Scholarship (Ministry of Social Justice)\n• Fee concession under SC/ST/OBC/PwD categories\n• Assistive device schemes: Assistance to Disabled Persons (ADIP scheme)\n• Skill development: PMKVY, DDUGKY, NAPS (apprenticeship)\n• Startup support: Startup India, Atal Innovation Mission\n\nFor applying, visit the Scholarship Cell or check scholarships.gov.in",
    department: "Scholarship / Student Affairs Cell",
    email: "scholarship@aitdkanpur.ac.in",
    links: { "National Scholarship Portal": "https://scholarships.gov.in", "ADIP Scheme": "https://disabilityaffairs.gov.in" },
    followUp: ["scholarship", "disability support", "fee structure"]
  },
  "social media": {
    answer: "📱 AITD Kanpur Official Social Media & Communication:\n\n• Important updates are shared via official WhatsApp groups (batch-wise and department-wise)\n• Students should be added to the official group by their CR or HOD\n• Check notice boards regularly — physical boards in each department\n• AKTU official notices are available at: aktu.ac.in\n• Email communications come from official college email IDs\n• Beware of unofficial groups spreading misinformation\n\nFor any doubt, always verify with HOD, Admin, or official AKTU sources.",
    department: "Admin / Student Affairs",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["grievance", "student council", "admission"]
  },
  "about aitd": {
    answer: "🏛️ About Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur:\n\n• Full Name: Dr. Ambedkar Institute of Technology for Divyangjan\n• Location: Kanpur, Uttar Pradesh, India\n• Type: Government Engineering Institution under Dept. of Social Welfare, UP\n• Affiliation: Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow\n• Mission: Providing quality technical education to students with disabilities (Divyangjan)\n• Named after: Dr. B.R. Ambedkar — architect of Indian Constitution\n• Programs: B.Tech in multiple branches\n• Special features: Fully accessible campus, disability-inclusive education model\n\nAITD is a pioneering institution in inclusive technical education in India.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["disability support", "departments", "admission"]
  },
  "contact": {
    answer: "📞 Contact AITD Kanpur:\n\n• Address: Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur, Uttar Pradesh\n• Director's Office: director@aitdkanpur.ac.in\n• Admissions: admissions@aitdkanpur.ac.in\n• Exam Cell: exams@aitdkanpur.ac.in\n• Training & Placement: tpc@aitdkanpur.ac.in\n• Anti-Ragging Helpline: 1800-180-5522 (toll-free)\n• Counselling: WhatsApp +91-9415838507 / +91-7460015213\n\nFor specific department contacts, check the college notice board or ask the admin office.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    whatsapp: "https://wa.me/919415838507",
    followUp: ["about aitd", "principal", "grievance"]
  },
  "kanpur": {
    answer: "🏙️ AITD is located in Kanpur, Uttar Pradesh's largest industrial city.\n\n• Kanpur is well-connected by rail, road, and air\n• Nearest Railway Station: Kanpur Central (CNB) — major junction on Indian Railways\n• Nearest Airport: Kanpur Airport (Chakeri) / Lucknow Chaudhary Charan Singh Airport (~90 km)\n• City known as 'Leather City of India' — large industrial base\n• Educational hub with IIT Kanpur, HBTU, and CSJMU among major institutions\n• Students can explore city amenities, markets, and leisure spots\n\nAITD's campus is located within Kanpur city limits.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["transport", "hostel", "about aitd"]
  },
  "mental health": {
    answer: "💙 Mental Health Support at AITD Kanpur:\n\n• Academic stress, exam pressure, disability-related frustration, homesickness — all are valid struggles\n• AITD has a dedicated Counselling Cell\n• Talking to someone is STRENGTH, not weakness\n• You can also connect via WhatsApp for confidential support\n• The counsellors are trained to support students with disabilities specifically\n• If you're in crisis or feel overwhelmed — please reach out immediately\n• iCall Helpline (Tata Institute): 9152987821\n• Vandrevala Foundation: 1860-2662-345 (24x7)\n\n💛 You are not alone. Help is available.",
    department: "Counselling Cell",
    whatsapp: "https://wa.me/919415838507 or https://wa.me/917460015213",
    followUp: ["counselling", "anti ragging", "icc"]
  },
  "convocation": {
    answer: "🎓 Convocation at AITD / AKTU:\n\n• Convocation is the formal ceremony where degrees are awarded by AKTU\n• Held annually at AKTU, Lucknow (usually Nov–Dec or as announced)\n• Students who have passed all semesters are eligible\n• Convocation form must be filled and fee paid on AKTU ERP within the deadline\n• Formal attire / academic robe required\n• Parents/guardians are invited\n• Gold medals and academic distinctions are awarded during convocation\n\nFor convocation updates, check AKTU website and college notice boards.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU Website": "https://aktu.ac.in" },
    followUp: ["degree certificate", "no dues", "alumni"]
  },
  "dress code": {
    answer: "👕 Dress Code at AITD Kanpur:\n\n• Formal dress code is encouraged in academic areas\n• Lab coats/aprons are mandatory in labs during practical sessions\n• Special events (convocation, farewell, cultural) may have specific dress requirements\n• Students with disability may be accommodated for dress code norms (e.g., due to prosthetics or wheelchair use)\n• Uniform (if applicable): Check with admin/HOD for any branch-specific uniform requirements\n• Avoid revealing, offensive, or inappropriate clothing on campus",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["anti ragging", "cultural event", "about aitd"]
  },
  "election": {
    answer: "🗳️ Student Council Elections at AITD Kanpur:\n\n• Student Council elections are held annually as per AKTU and Lyngdoh Committee guidelines\n• Positions: President, VP, General Secretary, Cultural, Sports, Technical Secretaries\n• Any regular student (no pending backlogs, min attendance) can contest\n• Voting is by secret ballot among eligible students\n• Election conduct is overseen by election officers appointed by the Principal\n• After election, the council works with administration for student welfare\n\nDates announced by the Administration near the start of odd semester.",
    department: "Admin / Student Affairs",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["student council", "grievance", "cultural event"]
  },
  "research": {
    answer: "🔬 Research Activities at AITD Kanpur:\n\n• Faculty and students engage in research projects in engineering and applied sciences\n• Areas: Assistive technology, accessibility solutions, embedded systems, software applications for PwD\n• Students can participate in research under faculty guidance\n• Research papers may be published in national/international conferences and journals\n• AKTU organizes student research conferences where AITD students can present\n• Funding opportunities: DST, DBT, SERB government grants\n\nContact your department faculty for research collaboration opportunities.",
    department: "Research Cell / Departments",
    email: "research@aitdkanpur.ac.in",
    followUp: ["project submission", "nptel", "technical fest"]
  }
};

// ═══════════════════════════════════════════
//  FOLLOW-UP CHIPS MAPPING
// ═══════════════════════════════════════════
const FOLLOW_UP_LABELS = {
  "cultural event":"🎭 Cultural Events", "sports":"🏆 Sports", "placement drive":"💼 Placement",
  "exam schedule":"📅 Exams", "fee structure":"💰 Fees", "admission":"📋 Admission",
  "hostel":"🏠 Hostel", "scholarship":"🎓 Scholarship", "library":"📚 Library",
  "counselling":"💚 Counselling", "anti ragging":"🛡️ Anti-Ragging", "technical fest":"⚙️ Tech Fest",
  "alumni":"👥 Alumni", "disability support":"♿ Disability Support", "nss":"🤝 NSS",
  "freshers":"🎉 Freshers", "backlog":"📚 Backlog", "result":"📊 Results",
  "internship process":"💻 Internship", "higher education":"🎓 Higher Studies",
  "startup":"🚀 Startup", "industrial experts":"🏢 Industry Experts",
  "workshop":"🔧 Workshops", "seminar":"📚 Seminars", "industrial visit":"🏭 Industrial Visit",
  "gate preparation":"📐 GATE Prep", "nptel":"🎯 NPTEL", "lab":"🔬 Labs",
  "wifi":"📶 Wi-Fi", "transport":"🚌 Transport", "medical":"🏥 Medical",
  "bonafide":"📄 Bonafide Cert.", "migration certificate":"📤 Migration TC",
  "character certificate":"📜 Character Cert.", "grievance":"⚖️ Grievance",
  "alumni mentorship":"🤝 Alumni Mentor", "icc":"⚖️ ICC / POSH",
  "equal opportunity":"♿ Equal Opportunity", "ncc":"🎖️ NCC", "sports facility":"⚽ Sports Ground",
  "canteen":"🍽️ Canteen", "about aitd":"🏛️ About AITD", "contact":"📞 Contact",
  "mental health":"💙 Mental Health", "degree certificate":"🎓 Degree Cert.",
  "departments":"🏛️ Departments", "research":"🔬 Research", "rpwd act":"⚖️ RPWD Act",
  "aktu":"🏛️ AKTU", "revaluation":"📝 Re-evaluation", "practical exam":"🔬 Practicals",
  "project submission":"🛠️ Project", "online learning":"💻 Online Learning",
  "computer lab":"💻 Computer Lab", "grade card":"📊 Grade Card",
  "attendance policy":"📊 Attendance", "guest lecture":"🎤 Guest Lecture"
};

// Greeting keywords
const GREETINGS = ["hi", "hello", "hey", "namaste", "hii", "helo", "namaskar", "good morning", "good afternoon", "good evening", "sup", "yo"];

// ═══════════════════════════════════════════
//  CANVAS PARTICLE BACKGROUND
// ═══════════════════════════════════════════
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r  = Math.random() * 1.5 + 0.5;
      this.a  = Math.random() * 0.5 + 0.1;
      const palette = ['#e85d4a','#ff7b6a','#f5a623','#22d68a','#00c8e8'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.a;
      ctx.fillStyle   = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 100; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 120) {
          ctx.save();
          ctx.globalAlpha = (1 - d/120) * 0.08;
          ctx.strokeStyle = '#e85d4a';
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ═══════════════════════════════════════════
//  SPLASH SCREEN
// ═══════════════════════════════════════════
const splashMsgs = [
  "Loading AITD knowledge base...",
  "Indexing 100+ campus topics...",
  "Connecting to department database...",
  "Preparing smart routing engine...",
  "Setting up AI assistant...",
  "Campus Connect AI is ready! 🚀"
];
let splashIdx = 0;
const splashMsgEl = document.getElementById('splash-msg');
const splashInterval = setInterval(() => {
  splashIdx++;
  if (splashMsgEl && splashMsgs[splashIdx]) splashMsgEl.textContent = splashMsgs[splashIdx];
  if (splashIdx >= splashMsgs.length - 1) clearInterval(splashInterval);
}, 400);

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      document.getElementById('app').classList.remove('hidden');
    }, 600);
  }, 2800);
});

// ═══════════════════════════════════════════
//  CHAT ENGINE
// ═══════════════════════════════════════════
let chatHistory = [];
let isTyping = false;

function sendMessage() {
  const input = document.getElementById('user-input');
  const text  = input.value.trim();
  if (!text || isTyping) return;
  input.value = '';
  autoResize(input);
  appendUserMessage(text);
  processQuery(text);
}

function handleEnter(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function quickAsk(token) {
  if (isTyping) return;
  appendUserMessage(token.charAt(0).toUpperCase() + token.slice(1));
  processQuery(token);
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 140) + 'px';
}

function appendUserMessage(text) {
  const body = document.getElementById('chat-body');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const row  = document.createElement('div');
  row.className = 'msg-row user-row';
  row.innerHTML = `
    <div class="msg-bubble user-bubble">
      <div class="user-msg-text">${escapeHTML(text)}</div>
      <div class="msg-time">${time}</div>
    </div>
    <div class="msg-avatar user-av"><i class="fas fa-user"></i></div>
  `;
  body.appendChild(row);
  scrollBottom();
  chatHistory.push({ role: 'user', text });
}

function processQuery(query) {
  isTyping = true;
  showTyping();
  // Hide quick replies
  document.getElementById('quick-replies').style.display = 'none';

  const delay = 800 + Math.random() * 600;
  setTimeout(() => {
    hideTyping();
    isTyping = false;
    const result = findAnswer(query.toLowerCase().trim());
    appendBotMessage(result, query);
    updateQuickReplies(result);
  }, delay);
}

function findAnswer(q) {
  // Check greetings
  if (GREETINGS.some(g => q === g || q.startsWith(g + ' '))) {
    return { type: 'greeting' };
  }

  // Check help
  if (q.includes('help') || q.includes('what can you do') || q === '?') {
    return { type: 'help' };
  }

  // Direct key match
  for (const key of Object.keys(KB)) {
    if (q.includes(key)) return { type: 'found', key, data: KB[key] };
  }

  // Partial / synonym matching
  const synonyms = {
    "tc":["migration certificate"], "transfer certificate":["migration certificate"],
    "shankhanad":["cultural event"], "aaveg":["sports"],
    "hostel facility":["hostel"], "wifi":["wifi"], "internet":["wifi"],
    "food":["canteen"], "mess":["canteen"], "meal":["canteen"],
    "library book":["library"], "borrow book":["library"],
    "fees":["fee structure"], "tuition":["fee structure"],
    "mk":["migration certificate"], "no objection":["migration certificate"],
    "backpaper":["backlog"], "fail":["backlog"], "arrear":["backlog"],
    "marks":["result","grade card"], "marksheet":["grade card"], "transcript":["grade card"],
    "college":["about aitd"], "institute":["about aitd"], "aitd":["about aitd"],
    "ambedkar":["about aitd"], "divyangjan":["disability support"],
    "disabled":["disability support"], "handicap":["disability support"], "pwd":["disability support"],
    "ragging":["anti ragging"], "bully":["anti ragging"],
    "harassment":["icc","anti ragging"], "posh":["icc"],
    "mental":["mental health","counselling"], "stress":["mental health","counselling"],
    "sad":["mental health","counselling"], "depressed":["mental health","counselling"],
    "anxiety":["mental health","counselling"],
    "job":["placement drive"], "company":["placement drive"],
    "resume":["resume"], "cv":["resume"],
    "date sheet":["exam schedule"], "timetable":["time table"],
    "train":["railway concession"], "railway":["railway concession"],
    "bus":["transport"], "vehicle":["transport"],
    "bank":["bank account"], "account":["bank account"],
    "nss":["nss"], "ncc":["ncc"],
    "degree":["degree certificate"], "convocation":["convocation"],
    "election":["election"], "student union":["student council"],
    "yoga":["meditation yoga"], "meditation":["meditation yoga"],
    "research":["research"], "paper":["research"],
    "startup":["startup"], "entrepreneur":["startup"],
    "hackathon":["technical fest"], "coding":["technical fest","online learning"],
    "python":["online learning","nptel"], "ml":["online learning"],
    "rpwd":["rpwd act"], "disability rights":["rpwd act"],
    "iqac":["iqac"], "naac":["naac"],
    "project":["project submission"], "minor project":["project submission"],
    "viva":["practical exam"], "practical":["practical exam"],
    "sports day":["sports"], "cricket":["sports"], "football":["sports"],
    "badminton":["sports"], "chess":["sports"],
    "gate":["gate preparation"], "pgm":["higher education"],
    "nptel":["nptel"], "swayam":["online learning"],
    "photo":["id card"], "pass":["id card"],
    "discrimination":["anti discrimination","equal opportunity"],
    "screen reader":["assistive technology"], "braille":["assistive technology"],
    "government scheme":["government schemes"], "pm":["government schemes"],
    "leave":["leave application"], "absent":["leave application"],
    "dues":["no dues"], "clearance":["no dues"],
    "enroll":["enrollment"], "roll number":["enrollment"],
    "representative":["class representative"], "cr":["class representative"],
    "kanpur city":["kanpur"], "location":["kanpur","contact"],
    "address":["contact"], "phone":["contact"], "email":["contact"]
  };

  for (const [syn, keys] of Object.entries(synonyms)) {
    if (q.includes(syn)) {
      const key = keys[0];
      if (KB[key]) return { type: 'found', key, data: KB[key] };
    }
  }

  // Partial word match in KB keys
  for (const key of Object.keys(KB)) {
    const words = key.split(' ');
    if (words.some(w => w.length > 3 && q.includes(w))) {
      return { type: 'found', key, data: KB[key] };
    }
  }

  return { type: 'notfound', query: q };
}

function appendBotMessage(result, original) {
  const body = document.getElementById('chat-body');
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const row  = document.createElement('div');
  row.className = 'msg-row bot-row';

  let inner = '';

  if (result.type === 'greeting') {
    inner = `
      <div class="answer-header">
        <span class="answer-tag tag-official">Campus Connect AI</span>
      </div>
      <div class="answer-body">Namaste! 🙏 I'm your official Campus Connect AI for <strong>Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur</strong>.\n\nHow can I help you today? Ask me anything about:\n• Academics, Exams, Results\n• Events, Cultural & Sports\n• Hostel, Library, Canteen\n• Scholarships, Disability Support\n• Placements, Internships\n• And much more!</div>
      <div class="follow-up-chips">
        <span class="fu-chip" onclick="quickAsk('about aitd')">🏛️ About AITD</span>
        <span class="fu-chip" onclick="quickAsk('exam schedule')">📅 Exams</span>
        <span class="fu-chip" onclick="quickAsk('placement drive')">💼 Placement</span>
        <span class="fu-chip" onclick="quickAsk('disability support')">♿ PwD Support</span>
      </div>
    `;
  } else if (result.type === 'help') {
    inner = `
      <div class="answer-header"><span class="answer-tag tag-official">Help Guide</span></div>
      <div class="answer-body">I can answer questions on <strong>100+ topics</strong> related to AITD Kanpur!\n\n<strong>Just type naturally about:</strong>\n• "cultural event" or "SHANKHANAD"\n• "fee structure" or "scholarship"\n• "hostel" or "library"\n• "placement" or "internship"\n• "disability support" or "RPWD act"\n• "anti ragging" or "counselling"\n• "exam schedule" or "AKTU"\n\nOr click the categories in the left sidebar!</div>
    `;
  } else if (result.type === 'found') {
    const d = result.data;
    inner = `
      <div class="answer-header">
        <span class="answer-tag tag-official">✅ Official Answer</span>
        ${d.department ? `<span style="font-size:0.72rem;color:var(--text3)">${d.department}</span>` : ''}
      </div>
      <div class="answer-body">${escapeHTML(d.answer).replace(/\n/g, '<br/>')}</div>
    `;

    // Department routing card
    if (d.department || d.email || d.whatsapp) {
      inner += `<div class="dept-card">
        <div class="dept-title"><i class="fas fa-map-marker-alt" style="color:var(--red)"></i> Department Routing</div>`;
      if (d.department) inner += `<div class="dept-row"><i class="fas fa-building"></i> ${escapeHTML(d.department)}</div>`;
      if (d.email) {
        const emails = d.email.split(' or ');
        emails.forEach(em => {
          inner += `<div class="dept-row"><i class="fas fa-envelope"></i> <a href="mailto:${em.trim()}">${escapeHTML(em.trim())}</a></div>`;
        });
      }
      if (d.whatsapp) {
        const was = d.whatsapp.split(' or ');
        was.forEach(wa => {
          inner += `<div class="dept-row"><i class="fab fa-whatsapp"></i> <a href="${wa.trim()}" target="_blank" class="wa-link">WhatsApp Chat</a></div>`;
        });
      }
      inner += `</div>`;
    }

    // External links
    if (d.links && Object.keys(d.links).length > 0) {
      inner += `<div class="link-pills">`;
      for (const [label, url] of Object.entries(d.links)) {
        inner += `<a href="${url}" target="_blank" class="link-pill"><i class="fas fa-external-link-alt"></i> ${escapeHTML(label)}</a>`;
      }
      inner += `</div>`;
    }

    // Follow-up chips
    if (d.followUp && d.followUp.length > 0) {
      inner += `<div class="follow-up-chips">`;
      d.followUp.slice(0, 4).forEach(f => {
        const label = FOLLOW_UP_LABELS[f] || f;
        inner += `<span class="fu-chip" onclick="quickAsk('${f}')">${escapeHTML(label)}</span>`;
      });
      inner += `</div>`;
    }

    chatHistory.push({ role: 'bot', key: result.key, text: d.answer });
  } else {
    // Not found
    const topSuggestions = ['cultural event','sports','placement drive','scholarship','disability support','hostel','exam schedule','counselling'];
    inner = `
      <div class="answer-header"><span class="answer-tag tag-notfound">⚠️ Not Found</span></div>
      <div class="not-found-body">
        I couldn't find specific information about <strong>"${escapeHTML(original)}"</strong> in my knowledge base.\n\nThis might be because:
        • The topic isn't in my database yet
        • Try rephrasing (e.g., "fees" instead of "payment")
        • Contact Admin directly: <a href="mailto:admin@aitdkanpur.ac.in" style="color:var(--cyan)">admin@aitdkanpur.ac.in</a>
        \nYou might also try:
      </div>
      <div class="not-found-sug">
        ${topSuggestions.map(s => `<span class="fu-chip" onclick="quickAsk('${s}')">${FOLLOW_UP_LABELS[s] || s}</span>`).join('')}
      </div>
    `;
  }

  row.innerHTML = `
    <div class="msg-avatar bot-av"><i class="fas fa-robot"></i></div>
    <div class="msg-bubble bot-bubble">
      ${inner}
      <div class="msg-time">${time}</div>
    </div>
  `;
  body.appendChild(row);
  scrollBottom();
}

function showTyping() {
  document.getElementById('typing').classList.remove('hidden');
  scrollBottom();
}
function hideTyping() {
  document.getElementById('typing').classList.add('hidden');
}

function updateQuickReplies(result) {
  const qr = document.getElementById('quick-replies');
  const chips = document.getElementById('qr-chips');
  qr.style.display = 'block';

  const defaultChips = ['cultural event','sports','placement drive','scholarship','disability support'];
  const toShow = (result.type === 'found' && result.data.followUp)
    ? result.data.followUp.slice(0,5)
    : defaultChips;

  chips.innerHTML = toShow.map(t =>
    `<button class="qr-chip" onclick="quickAsk('${t}')">${FOLLOW_UP_LABELS[t] || t}</button>`
  ).join('');
}

function scrollBottom() {
  const body = document.getElementById('chat-body');
  setTimeout(() => body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' }), 50);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

// ═══════════════════════════════════════════
//  UTILITY FUNCTIONS
// ═══════════════════════════════════════════
function clearChat() {
  const body = document.getElementById('chat-body');
  // Remove all messages except welcome
  const rows = body.querySelectorAll('.msg-row');
  rows.forEach((r, i) => { if (i > 0) r.remove(); });
  chatHistory = [];
  // Reset quick replies
  const chips = document.getElementById('qr-chips');
  const defaults = ['cultural event','sports','placement drive','exam schedule','scholarship'];
  chips.innerHTML = defaults.map(t =>
    `<button class="qr-chip" onclick="quickAsk('${t}')">${FOLLOW_UP_LABELS[t] || t}</button>`
  ).join('');
  document.getElementById('quick-replies').style.display = 'block';
}

function exportChat() {
  if (chatHistory.length === 0) { alert('No chat to export!'); return; }
  let txt = '=== Campus Connect AI — Chat Export ===\n';
  txt += `Date: ${new Date().toLocaleString()}\n`;
  txt += `College: Dr. Ambedkar Institute of Technology for Divyangjan, Kanpur\n`;
  txt += '=' .repeat(50) + '\n\n';
  chatHistory.forEach(msg => {
    txt += `[${msg.role.toUpperCase()}]\n${msg.text}\n\n`;
  });
  const blob = new Blob([txt], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `campus-connect-chat-${Date.now()}.txt`;
  a.click();
}

function handleFileAttach(e) {
  const file = e.target.files[0];
  if (!file) return;
  const body = document.getElementById('chat-body');
  const row  = document.createElement('div');
  row.className = 'msg-row user-row';
  row.innerHTML = `
    <div class="msg-bubble user-bubble">
      <div class="user-attach"><i class="fas fa-paperclip"></i> ${escapeHTML(file.name)} attached</div>
      <div class="msg-time">${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</div>
    </div>
    <div class="msg-avatar user-av"><i class="fas fa-user"></i></div>
  `;
  body.appendChild(row);
  scrollBottom();
  // Simulate response
  showTyping();
  isTyping = true;
  setTimeout(() => {
    hideTyping(); isTyping = false;
    const row2 = document.createElement('div');
    row2.className = 'msg-row bot-row';
    row2.innerHTML = `
      <div class="msg-avatar bot-av"><i class="fas fa-robot"></i></div>
      <div class="msg-bubble bot-bubble">
        <div class="answer-header"><span class="answer-tag tag-official">File Received</span></div>
        <div class="answer-body">I've received your file: <strong>${escapeHTML(file.name)}</strong>.\n\nFor document submission, please also email this to the relevant department. If you have a specific question about this document, feel free to ask!</div>
      </div>`;
    body.appendChild(row2);
    scrollBottom();
  }, 1000);
}

// Voice Input (Web Speech API)
let recognition;
function toggleVoice() {
  const btn = document.getElementById('voice-btn');
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Voice input not supported in this browser. Try Chrome!');
    return;
  }
  if (!recognition) {
    recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (e) => {
      const t = e.results[0][0].transcript;
      document.getElementById('user-input').value = t;
      btn.classList.remove('recording');
      btn.innerHTML = '<i class="fas fa-microphone"></i>';
      sendMessage();
    };
    recognition.onend = () => {
      btn.classList.remove('recording');
      btn.innerHTML = '<i class="fas fa-microphone"></i>';
    };
    recognition.onerror = () => {
      btn.classList.remove('recording');
      btn.innerHTML = '<i class="fas fa-microphone"></i>';
    };
  }
  if (btn.classList.contains('recording')) {
    recognition.stop();
  } else {
    recognition.start();
    btn.classList.add('recording');
    btn.innerHTML = '<i class="fas fa-stop"></i>';
  }
}

// Theme
function toggleTheme() {
  const html = document.documentElement;
  const isDark = !html.getAttribute('data-theme') || html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('theme-icon').className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  document.getElementById('theme-txt').textContent  = isDark ? 'Dark Mode' : 'Light Mode';
}

// Sidebar toggle (mobile)
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Right Panel
function toggleRightPanel() {
  document.getElementById('right-panel').classList.toggle('open');
}

// Help dialog
function showHelp() {
  processQuery('help me');
}

window.addEventListener('click', (e) => {
  const sb = document.getElementById('sidebar');
  if (sb.classList.contains('open') && !sb.contains(e.target) && !e.target.closest('.mob-menu-btn')) {
    sb.classList.remove('open');
  }
});