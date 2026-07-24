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
  },

  /* ══════════════════════════════════════════
     NEW TOKENS — NIRF, OFFICIAL & DETAILED DATA
     Source: aitd.ac.in, NIRF India (IR-E-C-46823),
             Careers360, Shiksha, CollegeDekho, UP Govt.
  ══════════════════════════════════════════ */

  /* ── Institution Identity & NIRF ── */
  "nirf": {
    answer: "📊 NIRF & AITD Kanpur:\n\n• AITD participates in NIRF data submission annually\n• NIRF Institute ID: IR-E-C-46823 (Engineering category)\n• AITD is not listed in NIRF top-200 ranked colleges (2024) but participates in the ranking exercise\n• NIRF parameters evaluated: Teaching & Learning, Research, Graduation Outcomes, Outreach & Inclusivity, Perception\n• AITD scores high on Outreach & Inclusivity due to 60–100% Divyangjan reservation\n• View submitted data: Search IR-E-C-46823 on nirfindia.org",
    department: "IQAC / Admin",
    email: "iqac@aitdkanpur.ac.in",
    links: { "NIRF India Portal": "https://www.nirfindia.org", "AITD Official Site": "https://www.aitd.ac.in" },
    followUp: ["naac", "iqac", "about aitd"]
  },
  "institute history": {
    answer: "🏛️ History of AITD Kanpur:\n\n• Founded: 1997 by Government of Uttar Pradesh\n• Former Name: Dr. Ambedkar Institute of Technology for Handicapped (AITH)\n• Current Name: AITD — renamed to align with RPWD Act 2016\n• Established under a World Bank-assisted project for technical education\n• Governed under the Persons with Disabilities Act, 1995 (now RPWD Act 2016)\n• Recognized under Section 2(f) of the UGC Act, 1956\n• Affiliated with AKTU (formerly UPTU), Lucknow\n• Named after Dr. B.R. Ambedkar — father of Indian Constitution\n\nAITD is one of India's pioneering government institutes for inclusive technical education.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["about aitd", "disability support", "rpwd act"]
  },
  "campus": {
    answer: "🏫 AITD Kanpur Campus Details:\n\n• Campus Area: Approximately 15–20 acres\n• Location: Awadhpuri, Kanpur, UP (near Grand Trunk Road / National Highway)\n• Landmark: Opposite Rama Dental College, Kanpur\n• Fully barrier-free campus — specially designed for Divyangjan\n• Infrastructure: Academic blocks, admin building, hostel blocks, library, labs, canteen, sports ground\n• New H Block (CSE Dept.) recently constructed\n• Atal Lab Centre on campus for innovation and skill development\n• Wheelchair-accessible classrooms, ramps, special washrooms throughout\n• Purpose-built — likely the best accessible campus in UP for PwD students",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["hostel", "library", "disability support"]
  },
  "atal lab": {
    answer: "💡 Atal Lab Centre at AITD Kanpur:\n\n• Established under NITI Aayog's Atal Innovation Mission (AIM)\n• Available for students of all departments\n• Activities: 3D printing, robotics, electronics prototyping, software tools\n• Useful for final year project development and research\n• Innovation challenges and hackathons organized here\n• IIC (Innovation Council) events held in the Atal Lab\n\nContact the IIC Convener or Innovation Cell to access Atal Lab facilities.",
    department: "IIC / Innovation Cell",
    email: "innovation@aitdkanpur.ac.in",
    followUp: ["iic", "startup", "technical fest"]
  },

  /* ── B.Tech Programs ── */
  "btech programs": {
    answer: "🎓 B.Tech Programs at AITD Kanpur (AKTU Affiliated):\n\n• Computer Science & Engineering (CSE) — 120 seats\n• CSE (AI & Machine Learning) — 60 seats\n• Information Technology (IT) — 60 seats\n• Electronics Engineering — 60 seats\n• Biotechnology — 60 seats\n• Chemical Engineering — 60 seats\n\n• Total Intake: ~420 seats\n• Duration: 4 years (8 semesters)\n• 60% seats reserved for Divyangjan (PwD) students\n• Admission via JEE Main / AKTU counselling",
    department: "Academic Section",
    email: "academics@aitdkanpur.ac.in",
    links: { "AKTU Website": "https://aktu.ac.in" },
    followUp: ["cse department", "ai ml", "biotechnology", "chemical engineering", "admission"]
  },
  "cse department": {
    answer: "💻 Computer Science & Engineering (CSE) at AITD Kanpur:\n\n• Intake: 120 seats (largest department)\n• Curriculum: Data Structures, Algorithms, OS, DBMS, Networking, Web Dev, AI/ML (AKTU syllabus)\n• New H Block constructed for CSE\n• Special: NVDA/JAWS screen readers for visually impaired students\n• Placement (2024): 49 students placed from CSE\n• Software in labs: C/C++, Java, Python, MATLAB, MS Office",
    department: "CSE Department",
    email: "cse@aitdkanpur.ac.in",
    followUp: ["ai ml", "computer lab", "placement drive", "btech programs"]
  },
  "ai ml": {
    answer: "🤖 B.Tech CSE (AI & Machine Learning) at AITD Kanpur:\n\n• Intake: 60 seats\n• Covers: Artificial Intelligence, Machine Learning, Deep Learning, Data Science, NLP, Computer Vision\n• Tools: Python, TensorFlow, PyTorch, Scikit-learn, Jupyter Notebooks\n• High industry demand — excellent placement potential\n• 60% seats reserved for Divyangjan students\n• One of AITD's newest and most in-demand engineering programs",
    department: "CSE / AI-ML Department",
    email: "cse@aitdkanpur.ac.in",
    followUp: ["cse department", "placement drive", "online learning", "btech programs"]
  },
  "electronics engineering": {
    answer: "⚡ Electronics Engineering at AITD Kanpur:\n\n• Intake: 60 seats\n• Covers: Circuit design, Signal processing, Microprocessors, VLSI, Embedded Systems, PCB Design\n• Labs: Oscilloscopes, function generators, CROs, embedded systems kits\n• Placement (2024): 25 students placed\n• Career options: VLSI design, embedded systems, telecom, PSUs (BHEL, NTPC)\n• GATE is especially valuable for Electronics graduates — PSU recruitment",
    department: "Electronics Engineering Department",
    email: "ece@aitdkanpur.ac.in",
    followUp: ["lab", "gate preparation", "placement drive", "btech programs"]
  },
  "biotechnology": {
    answer: "🧬 Biotechnology (B.Tech) at AITD Kanpur:\n\n• Intake: 60 seats\n• Covers: Molecular Biology, Genetic Engineering, Bioprocess Technology, Bioinformatics, Immunology\n• Well-equipped biotech lab\n• Placement (2024): 9 students placed\n• Career options: Pharma industry, research labs, healthcare, UPSC/SSC\n• Higher studies: M.Tech Biotech, M.Sc Life Sciences, MBA Healthcare\n• Research in assistive biotech for disability rehabilitation possible",
    department: "Biotechnology Department",
    email: "biotech@aitdkanpur.ac.in",
    followUp: ["gate preparation", "research", "placement drive", "btech programs"]
  },
  "chemical engineering": {
    answer: "⚗️ Chemical Engineering (B.Tech) at AITD Kanpur:\n\n• Intake: 60 seats\n• Covers: Fluid Mechanics, Heat Transfer, Reaction Engineering, Process Design, Thermodynamics\n• Companies like Technip Energies have recruited AITD Chemical Engg. students\n• Placement (2024): 24 students placed\n• Career: Oil & Gas (HPCL, BPCL, IOCL), Fertilizer plants, Pharmaceuticals\n• GATE Chemical Engineering paper available for PSU jobs",
    department: "Chemical Engineering Department",
    email: "chem@aitdkanpur.ac.in",
    followUp: ["gate preparation", "placement drive", "higher education", "btech programs"]
  },
  "information technology": {
    answer: "💻 Information Technology (B.Tech - IT) at AITD Kanpur:\n\n• Intake: 60 seats\n• Covers: Software Engineering, DBMS, Networking, Web Technologies, Cloud Computing, Cybersecurity\n• Placement (2024): 42 students placed — 2nd highest after CSE\n• Career: Software development, IT services, web development, cybersecurity\n• Students encouraged to take NPTEL certifications in cloud, networking",
    department: "Information Technology Department",
    email: "it@aitdkanpur.ac.in",
    followUp: ["cse department", "computer lab", "placement drive", "nptel"]
  },

  /* ── Diploma Programs ── */
  "diploma programs": {
    answer: "📜 Diploma Programs at AITD Kanpur (BTEUP Affiliated):\n\n• 100% seats reserved exclusively for Divyangjan (40%+ disability)\n• Intake: 40 seats per program\n• Affiliated with Board of Technical Education, UP (BTEUP)\n\n📚 Programs:\n  1. Computer Science & Engineering Diploma — 3 years\n  2. Architectural Assistantship — 3 years\n  3. Modern Office Management & Secretarial Practice (MOM&SP) — 2 years\n\n• Admission via JEECUP counselling\n• Food subsidy available for Divyang diploma students in hostel",
    department: "Diploma Wing / Admin",
    email: "admin@aitdkanpur.ac.in",
    links: { "JEECUP Portal": "https://jeecup.admissions.nic.in", "BTEUP": "https://bteup.ac.in" },
    followUp: ["architectural assistantship", "modern office management", "diploma cse", "admission"]
  },
  "architectural assistantship": {
    answer: "🏗️ Architectural Assistantship Diploma at AITD Kanpur:\n\n• Duration: 3 years (BTEUP affiliated)\n• 100% reserved for Divyangjan | Intake: 40 seats\n• Covers: Architectural drawing, AutoCAD, building design, construction materials, urban planning basics\n• Career: Drafting assistant in architecture firms, civil construction, government PWD/CPWD\n• Suitable for students with hearing impairment or locomotor disability\n• Admission via JEECUP counselling",
    department: "Diploma Wing",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["diploma programs", "admission", "computer lab"]
  },
  "modern office management": {
    answer: "📋 Modern Office Management & Secretarial Practice (MOM&SP) Diploma at AITD:\n\n• Duration: 2 years (BTEUP affiliated)\n• 100% reserved for Divyangjan | Intake: 40 seats\n• Covers: Office management, stenography, shorthand, MS Office, communication, secretarial procedures\n• Career: Office assistant, data entry operator, stenographer in government/private offices\n• Ideal for students with physical/locomotor disability\n• Government jobs: SSC Steno, various clerk posts accessible after this diploma\n• Admission via JEECUP counselling",
    department: "Diploma Wing",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["diploma programs", "admission", "disability support"]
  },
  "diploma cse": {
    answer: "💻 Computer Science & Engineering Diploma at AITD Kanpur:\n\n• Duration: 3 years (BTEUP affiliated)\n• 100% reserved for Divyangjan | Intake: 40 seats\n• Covers: C/C++, Web development, Database basics, Networking, MS Office\n• After diploma: Can pursue B.Tech lateral entry (2nd year) at AKTU colleges\n• Accessible computer labs with NVDA/JAWS screen reader support\n• Admission via JEECUP counselling",
    department: "Diploma Wing / CSE Department",
    email: "cse@aitdkanpur.ac.in",
    followUp: ["diploma programs", "cse department", "admission", "computer lab"]
  },

  /* ── Fee Structure (Accurate) ── */
  "fee non divyangjan": {
    answer: "💰 Fee Structure for Non-Divyangjan (General) Students at AITD:\n\n• Total Annual Fee (B.Tech): Approx. ₹76,000 per year (2024–25 session)\n• Paid semester-wise\n• Components: Tuition + Development + Exam + Library + Other charges\n• Payment: AKTU ERP portal (online), Demand Draft (in favor of 'Director, AITD, UP, Kanpur')\n• Late fee penalty after deadline\n\n⚠️ Fee subject to revision by AKTU/State Govt. Verify from Admin or official notice board.",
    department: "Accounts Section",
    email: "accounts@aitdkanpur.ac.in",
    followUp: ["fee structure", "scholarship", "fee payment", "divyangjan fee"]
  },
  "divyangjan fee": {
    answer: "💰 Fee Structure for Divyangjan (PwD) Students at AITD:\n\n• Total Annual Fee (B.Tech): Approx. ₹61,000 per year (2024–25 session)\n• Fee concession provided to Divyangjan students under UP Govt schemes\n• Additional reimbursements via:\n  - Social Welfare Dept scholarship\n  - OBC/SC/ST Welfare schemes\n  - Handicapped Welfare Dept schemes\n• Diploma students: Hostel food subsidy also available\n\n💡 Many PwD students pay minimal or zero net fee after all scholarship deductions!",
    department: "Accounts Section / Scholarship Cell",
    email: "scholarship@aitdkanpur.ac.in",
    followUp: ["scholarship", "fee structure", "disability support", "equal opportunity"]
  },
  "lateral entry": {
    answer: "📋 Lateral Entry (B.Tech 2nd Year) at AITD Kanpur:\n\n• Diploma holders can join B.Tech 2nd year (3rd sem) directly\n• Managed by AKTU through lateral entry counselling\n• Eligibility: Diploma in relevant engineering branch from recognized institution\n• 60% lateral entry seats reserved for Divyangjan at AITD\n• Documents: Diploma marksheet, 10+2, category certificate, PwD certificate\n• AITD diploma graduates can apply for lateral entry into B.Tech",
    department: "Admission Cell",
    email: "admissions@aitdkanpur.ac.in",
    links: { "AKTU Counselling": "https://aktu.ac.in" },
    followUp: ["btech programs", "diploma programs", "admission"]
  },
  "seat reservation": {
    answer: "🪑 Seat Reservation Policy at AITD Kanpur:\n\n• B.Tech: 60% Divyangjan (PwD 40%+ disability) + 40% General/OBC/SC/ST\n• Diploma: 100% exclusively for Divyangjan\n• Within PwD quota: Further SC/ST and OBC sub-reservations as per UP Govt. norms\n• Minimum disability: 40% certified by CMO / District Medical Board\n• AITD categorized as 'Aided PH' institute in JEECUP counselling portal",
    department: "Admission Cell",
    email: "admissions@aitdkanpur.ac.in",
    links: { "JEECUP Portal": "https://jeecup.admissions.nic.in" },
    followUp: ["admission", "disability support", "fee structure"]
  },

  /* ── Placement (Accurate Data) ── */
  "placement statistics": {
    answer: "📊 Placement Statistics at AITD Kanpur (2024 Data):\n\n• CSE: 49 students placed\n• Information Technology: 42 students placed\n• Electronics Engineering: 25 students placed\n• Chemical Engineering: 24 students placed\n• Biotechnology: 9 students placed\n\n• Salary Packages: ₹3 LPA – ₹12 LPA (on-campus drives)\n• Top Recruiters: Microsoft, TVS Motors, Technip Energies, PwC, Pie Infocomm\n\n⚠️ Numbers vary year-to-year. Contact TPC for latest batch data.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "top recruiters", "tpc", "internship process"]
  },
  "top recruiters": {
    answer: "🏢 Top Recruiters at AITD Kanpur Placement Drives:\n\n• Technology: Microsoft, Pie Infocomm\n• Consulting: PwC (PricewaterhouseCoopers)\n• Engineering / Manufacturing: TVS Motors, Technip Energies\n• Government PSUs and state organizations also recruit\n• Packages offered: ₹3 LPA – ₹12 LPA\n• CSE/IT/AI-ML students attract higher packages\n• Core engineering (ECE, Chemical, Biotech) attract specialized industry recruiters",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "placement statistics", "internship process"]
  },
  "tpc": {
    answer: "🎯 Training & Placement Cell (TPC) at AITD Kanpur:\n\n• TPC is the bridge between students and industry\n• Functions:\n  - On-campus placement drives\n  - Internship opportunities circulation\n  - Pre-placement training (aptitude, communication, GD-PI)\n  - Resume/CV building workshops\n  - Industrial visits and expert talks\n  - Alumni networking sessions\n• Register with TPC from 3rd year onwards\n• Notifications via email and WhatsApp groups\n\nEmail: tpc@aitdkanpur.ac.in | TPC Office: Admin Block, AITD Campus",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "internship process", "career guidance"]
  },
  "salary package": {
    answer: "💸 Salary Packages at AITD Kanpur Placements:\n\n• Average CTC: ₹3 LPA – ₹6 LPA (on-campus)\n• Highest package: Up to ₹12 LPA (IT/software roles)\n• Core engineering entry-level: ₹2.5 LPA – ₹4 LPA\n• AI & ML graduates: Expected ₹4 LPA – ₹10 LPA+\n• Biotechnology: Lower on-campus; research/pharma roles preferred\n\n💡 Off-campus applications and higher studies can significantly boost earnings.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement statistics", "top recruiters", "higher education"]
  },

  /* ── Admission Details ── */
  "jee main admission": {
    answer: "📋 JEE Main Based B.Tech Admission at AITD Kanpur:\n\n• B.Tech admissions via JEE Main score + AKTU counselling\n• AITD listed as 'Aided PH' institute in AKTU counselling portal\n• Steps:\n  1. Appear in JEE Main (NTA)\n  2. Register for AKTU counselling at aktu.ac.in\n  3. Fill preference for AITD Kanpur in chosen branch\n  4. Attend document verification\n  5. Pay fee and report to AITD\n• Divyangjan students: Valid PwD certificate (40%+ disability, CMO issued) required",
    department: "Admission Cell",
    email: "admissions@aitdkanpur.ac.in",
    links: { "AKTU Counselling": "https://aktu.ac.in", "JEE Main NTA": "https://jeemain.nta.nic.in" },
    followUp: ["admission", "seat reservation", "fee structure", "btech programs"]
  },
  "jeecup diploma admission": {
    answer: "📋 JEECUP Diploma Admission at AITD Kanpur:\n\n• All diploma seats (100%) exclusively for Divyangjan students (40%+ disability)\n• Admission via JEECUP (Joint Entrance Examination Council, UP)\n• Programs: CSE Diploma (3yr), Architectural Assistantship (3yr), MOM&SP (2yr)\n• Steps:\n  1. Register and appear in JEECUP\n  2. Choose AITD Kanpur in counselling preferences\n  3. Document verification: Disability certificate, 10th marksheet, domicile\n  4. Pay fee and report to AITD\n• Eligibility: 10th pass with 40%+ disability",
    department: "Admission Cell / Diploma Wing",
    email: "admissions@aitdkanpur.ac.in",
    links: { "JEECUP Official": "https://jeecup.admissions.nic.in" },
    followUp: ["diploma programs", "seat reservation", "disability support"]
  },
  "disability certificate": {
    answer: "📄 Disability Certificate for AITD Admission:\n\n• Mandatory for PwD quota admission at AITD\n• Issued by: Chief Medical Officer (CMO) / District Medical Board\n• Minimum disability: 40% or above\n• Types accepted: Locomotor, Visual, Hearing, Speech, Intellectual, Multiple disabilities (21 categories under RPWD Act 2016)\n• UDID Card (Unique Disability ID) is now the preferred document\n• Apply for UDID at: swavlambancard.gov.in\n• For B.Tech PwD quota: 60% seats require this certificate\n• For Diploma: 100% seats require this certificate",
    department: "Equal Opportunity Cell / Admission Cell",
    email: "eoc@aitdkanpur.ac.in",
    links: { "UDID Card Registration": "https://www.swavlambancard.gov.in" },
    followUp: ["disability support", "seat reservation", "admission", "rpwd act"]
  },
  "udid card": {
    answer: "🪪 UDID Card (Unique Disability Identity Card) — For AITD Students:\n\n• Official disability ID issued by Ministry of Social Justice and Empowerment\n• Replaces multiple disability certificates — single card for all purposes\n• Benefits:\n  - Use for AITD PwD quota admission\n  - Government disability schemes access\n  - Scholarship applications\n  - Railway PwD concession\n  - ADIP scheme (assistive devices)\n• Apply online FREE at: swavlambancard.gov.in\n• Required docs: Disability certificate, Aadhaar, photo\n\nGet your UDID card as early as possible after admission!",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    links: { "UDID Card Portal": "https://www.swavlambancard.gov.in" },
    followUp: ["disability support", "disability certificate", "scholarship", "adip scheme"]
  },

  /* ── Scholarships (Detailed) ── */
  "adip scheme": {
    answer: "🦾 ADIP Scheme — Assistance to Disabled Persons (For AITD Students):\n\n• Provides free/subsidized assistive devices to PwD students\n• Items: Wheelchairs, hearing aids, white canes, artificial limbs, Braille kits, tricycles\n• Run by: Ministry of Social Justice & Empowerment\n• Eligibility: 40%+ disability, annual family income ≤₹2 lakh (free), ≤₹5 lakh (subsidized)\n• AITD organizes ALIMCO camps on campus for ADIP distribution\n• ALIMCO (Artificial Limbs Mfg. Corp.) conducts fittings and distribution\n\nContact the Equal Opportunity Cell for upcoming ADIP / ALIMCO camp dates.",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    links: { "ADIP Scheme Info": "https://disabilityaffairs.gov.in" },
    followUp: ["disability support", "assistive technology", "scholarship", "udid card"]
  },
  "up scholarship portal": {
    answer: "🎓 UP Scholarship Portal — For AITD Students:\n\n• Website: scholarship.up.gov.in\n• Manages UP State post-matric scholarships for SC/ST/OBC/General (EWS) and Minority students\n• Scholarships available:\n  - Post-Matric Scholarship (SC/ST): Full tuition fee reimbursement\n  - Post-Matric Scholarship (OBC): Fee support\n  - General/EWS: Limited financial support\n  - Minority: Muslim, Christian, Sikh, Parsi, Buddhist\n• Application window: Usually August–November each year\n• Required: Aadhaar, Bank Account, Income Certificate, Caste Certificate, Marksheets\n• Scholarship credited directly to bank account",
    department: "Scholarship Cell",
    email: "scholarship@aitdkanpur.ac.in",
    links: { "UP Scholarship Portal": "https://scholarship.up.gov.in", "NSP": "https://scholarships.gov.in" },
    followUp: ["scholarship", "bank account", "fee structure"]
  },
  "pwd scholarship": {
    answer: "♿ PwD Scholarship Schemes for AITD Students:\n\n1. NSP (scholarships.gov.in):\n   • Post-Matric Scholarship for Students with Disabilities (Ministry of SJ&E)\n   • Top Class Scholarship for PwD in premier institutions\n2. Divyangjan fee concession / waiver from UP State Govt\n3. AKTU Merit Scholarship: For top academic performers\n4. State Government PwD Welfare: Various state-level schemes\n5. ADIP Scheme: Assistive devices (not cash, but equipment)\n\n• Apply on BOTH NSP AND UP Scholarship portal\n• Deadline: September–November — don't miss it\n• Required: UDID/Disability certificate, income proof, bank details, Aadhaar",
    department: "Scholarship Cell",
    email: "scholarship@aitdkanpur.ac.in",
    links: { "National Scholarship Portal": "https://scholarships.gov.in" },
    followUp: ["scholarship", "udid card", "disability support", "fee structure"]
  },

  /* ── Infrastructure ── */
  "barrier free campus": {
    answer: "♿ Barrier-Free Campus at AITD Kanpur:\n\n• Purpose-built for barrier-free access\n• Accessibility features:\n  - Ramps at all building entries/exits\n  - Wheelchair-accessible classrooms (wide doors, no steps)\n  - Specially designed washrooms for PwD\n  - Tactile pathways for visually impaired students\n  - Accessible sports ground and outdoor areas\n• Hostel: Ground-floor rooms, accessible bathrooms for PwD\n• Makes AITD one of the most inclusive campuses in UP\n\nRaise any inaccessibility issues with the Equal Opportunity Cell.",
    department: "Equal Opportunity Cell / Admin",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "hostel", "campus"]
  },
  "hostel food": {
    answer: "🍽️ Hostel Food / Mess at AITD Kanpur:\n\n• Hostel mess provides breakfast, lunch, evening snacks, and dinner\n• Hygienic and affordable meals — both veg and non-veg options\n• Food subsidy provided for Divyangjan diploma students in hostel\n• Mess timings are fixed — adhere to schedule\n• Accessible for wheelchair users\n• For dietary needs: Communicate with mess committee or warden\n• Hostel fee includes accommodation + mess charges",
    department: "Hostel Administration",
    email: "hostel@aitdkanpur.ac.in",
    followUp: ["hostel", "canteen", "disability support"]
  },
  "hostel warden": {
    answer: "🏠 Hostel Warden at AITD Kanpur:\n\n• Each hostel (Boys' and Girls') has a designated Warden\n• Responsibilities: Discipline, room allotment, maintenance, safety, emergency support\n• Usually a faculty member stationed near the hostel\n• For emergency (medical, security): Contact warden immediately\n• Hostel entry/exit timings are regulated — late entry needs warden permission\n\nContact Admin Office for current warden contact details.",
    department: "Hostel Administration",
    email: "hostel@aitdkanpur.ac.in",
    followUp: ["hostel", "anti ragging", "medical"]
  },
  "library digital": {
    answer: "💻 Digital Library Resources at AITD Kanpur:\n\n• Digital resources available:\n  - NPTEL video lectures (nptel.ac.in)\n  - AKTU e-Pathshala study material\n  - SWAYAM courses (swayam.gov.in)\n  - N-LIST (INFLIBNET): 6000+ e-journals, 3.35 lakh e-books for colleges\n• Previous year question papers in library\n• Library membership mandatory (Student ID) for borrowing\n• Digital access: Login with enrollment number\n• Timings: Mon–Sat, 9 AM – 5 PM",
    department: "Library",
    email: "library@aitdkanpur.ac.in",
    links: { "NPTEL": "https://nptel.ac.in", "SWAYAM": "https://swayam.gov.in", "N-LIST INFLIBNET": "https://nlist.inflibnet.ac.in" },
    followUp: ["library", "nptel", "online learning"]
  },
  "n list": {
    answer: "📖 N-LIST (INFLIBNET) — Digital Resources for AITD Students:\n\n• 6,000+ e-journals and 3,35,000+ e-books available\n• Subjects: Engineering, Science, Management, Humanities\n• Remote login available — access from hostel/home\n• Registration through AITD library coordinator\n• Useful for: Research papers, project literature surveys, academic references\n• Login via: nlist.inflibnet.ac.in (credentials from AITD library)",
    department: "Library",
    email: "library@aitdkanpur.ac.in",
    links: { "N-LIST Portal": "https://nlist.inflibnet.ac.in" },
    followUp: ["library", "research", "library digital"]
  },
  "erp portal": {
    answer: "🖥️ AKTU ERP Portal — For AITD Students:\n\n• URL: erp.aktu.ac.in\n• Services available:\n  - Exam form filling\n  - Fee payment\n  - Result and grade card download\n  - Attendance view\n  - Enrollment registration\n  - Backlog/re-evaluation form\n  - Scholarship forms (some schemes)\n• Login: Enrollment number + password\n• Check ERP regularly during exam season for notifications",
    department: "Academic / Exam Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP Portal": "https://erp.aktu.ac.in" },
    followUp: ["aktu", "exam schedule", "result", "enrollment"]
  },

  /* ── Academic Support ── */
  "class counsellor": {
    answer: "👩‍🏫 Class Counsellor at AITD Kanpur:\n\n• Every class is assigned a faculty member as Class Counsellor\n• Responsibilities:\n  - Monitoring attendance and academic progress\n  - First contact for student issues\n  - Coordinating with HOD and parents\n  - Guiding on academics, career, and conduct\n  - Connecting students with counselling/grievance cells\n• Approach your Class Counsellor before escalating to HOD\n\nClass counsellor details shared at start of each semester.",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["attendance policy", "counselling", "grievance", "hod"]
  },
  "hod": {
    answer: "🏛️ Head of Department (HOD) at AITD Kanpur:\n\n• Each department has a Head of Department (HOD)\n• Responsibilities:\n  - Academic planning and timetable coordination\n  - Faculty supervision\n  - Handling escalated student issues\n  - Coordinating placements and industrial visits\n  - Approving leaves, project guides, departmental activities\n• Escalate to HOD only after discussing with Class Counsellor\n• HOD signs bonafide certificates, project synopsis, official documents",
    department: "Respective Departments",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["class counsellor", "grievance", "departments"]
  },
  "academic calendar": {
    answer: "📅 Academic Calendar at AITD Kanpur (AKTU Norms):\n\n• Odd Semester (Jul–Nov): 1st, 3rd, 5th, 7th sem classes\n• Even Semester (Jan–Jun): 2nd, 4th, 6th, 8th sem classes\n• Key dates (approximate):\n  - Semester start: July (Odd) / January (Even)\n  - Sessional exams: 2 sets per semester\n  - External exams: Feb–Mar (Odd) / Jul–Aug (Even)\n  - Results: Apr–May (Odd) / Sep–Oct (Even)\n• AKTU releases official academic calendar at aktu.ac.in",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    links: { "AKTU Academic Calendar": "https://aktu.ac.in/pdfs/Academic_Calender.pdf" },
    followUp: ["exam schedule", "attendance policy", "result", "erp portal"]
  },
  "sessional exam": {
    answer: "📝 Sessional (Internal) Exams at AITD Kanpur:\n\n• Conducted twice per semester by AITD (CT-1 and CT-2)\n• Covers portion of syllabus unit-wise\n• Internal marks weightage: As per AKTU (typically 30–40% of total marks)\n• Missing sessionals without valid reason = 0 marks\n• Makeup may be allowed for genuine medical emergencies\n• Sessional schedule announced by HOD/Class Teacher at semester start\n\n💡 Sessionals are easier to score — prepare well!",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["exam schedule", "attendance policy", "grade card"]
  },
  "theory exam": {
    answer: "📃 Theory (End-Semester) Exams at AITD Kanpur:\n\n• Conducted by AKTU — 3 hours per paper\n• Total marks: 70 external + 30 internal = 100 (AKTU scheme)\n• Fill exam form on AKTU ERP before deadline\n• Bring: Hall ticket (download from ERP), ID card, stationery\n• PwD accommodations: Extra time (20 min/hour), scribe if eligible\n• Malpractice (UFM): Cancellation of ALL papers in that semester + disciplinary action",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["exam schedule", "disability support", "exam form", "attendance policy"]
  },
  "scribe policy": {
    answer: "✍️ Scribe (Writer) Policy for PwD Students at AITD:\n\n• Eligible: PwD students with 40%+ disability affecting writing (Visually impaired, Locomotor disability, etc.)\n• Benefits: Scribe provided + 20 min/hour extra time\n• Available for both sessional and AKTU exams\n• Process:\n  1. Apply to Examination Cell with disability certificate\n  2. Submit before exam form deadline\n  3. AITD/AKTU arranges or approves your own scribe\n• Eligibility per AKTU / UGC guidelines\n\nApply early — scribe arrangements need advance planning!",
    department: "Examination Cell / Equal Opportunity Cell",
    email: "exams@aitdkanpur.ac.in",
    followUp: ["disability support", "theory exam", "exam schedule", "equal opportunity"]
  },
  "extra time exam": {
    answer: "⏰ Extra Time in Exams for PwD Students at AITD:\n\n• As per UGC / AKTU norms for PwD students (40%+ disability):\n  - Extra 20 minutes per hour of examination\n  - For a 3-hour paper: 1 extra hour (total 4 hours)\n• Applies to both sessional and AKTU end-semester exams\n• One-time disability certification with Exam Cell is sufficient\n• Both scribe + extra time can be availed simultaneously\n\nThis is your right under RPWD Act 2016 — claim it without hesitation!",
    department: "Examination Cell / Equal Opportunity Cell",
    email: "exams@aitdkanpur.ac.in",
    followUp: ["scribe policy", "disability support", "theory exam"]
  },

  /* ── Student Life ── */
  "freshers orientation": {
    answer: "🎉 Freshers' Orientation Program at AITD Kanpur:\n\n• Held within first 2–3 weeks of new academic session\n• Activities:\n  - Welcome address by Director/Principal and faculty\n  - Department-wise introduction sessions\n  - Campus tour (especially accessible facilities for Divyangjan)\n  - Anti-ragging pledge and awareness session\n  - Introduction to AKTU ERP portal\n  - Cultural activities and senior-junior interactions\n• New PwD students: Special session on disability support services\n• Anti-ragging squads active during freshers' season",
    department: "Student Affairs Cell",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["freshers", "anti ragging", "disability support", "about aitd"]
  },
  "student union": {
    answer: "🏛️ Student Union / Council at AITD Kanpur:\n\n• Positions: President, VP, General Secretary, Treasurer, Cultural, Sports, Technical Secretaries\n• Annual elections per Lyngdoh Committee guidelines (AKTU mandated)\n• Activities:\n  - Organizing cultural, sports, technical events\n  - Representing student grievances to administration\n  - Coordinating canteen and hostel management\n  - Planning farewell and freshers' events\n• Any eligible student (no backlogs, 75%+ attendance) can contest",
    department: "Student Affairs Cell",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["student council", "election", "cultural event", "grievance"]
  },
  "hostel rules": {
    answer: "📜 Hostel Rules at AITD Kanpur:\n\n• Entry/Exit: Fixed timings; late entry needs warden permission\n• Visitors: Allowed during visiting hours in designated areas only\n• Noise: Silence during study hours (10 PM – 6 AM)\n• Alcohol/Drugs: STRICTLY PROHIBITED — immediate hostel expulsion\n• Ragging: Zero tolerance — report immediately\n• Damage to property: Charged to responsible student\n• Emergency: Call warden immediately for medical/security issues\n\nViolation of rules → hostel expulsion and disciplinary action.",
    department: "Hostel Administration",
    email: "hostel@aitdkanpur.ac.in",
    followUp: ["hostel", "anti ragging", "hostel warden"]
  },
  "internet facility": {
    answer: "📶 Internet & Wi-Fi at AITD Kanpur:\n\n• Campus Wi-Fi available in academic blocks; limited in hostel\n• Network: NKN (National Knowledge Network) or BSNL connectivity\n• Login: Student enrollment number for authentication\n• Streaming/gaming may be restricted — academic use prioritized\n• Computer labs: Dedicated high-speed internet during lab hours\n• For Wi-Fi issues: Visit IT Department office with your ID card\n• Students encouraged to use internet for NPTEL, SWAYAM, ERP access",
    department: "IT Department",
    email: "it@aitdkanpur.ac.in",
    followUp: ["wifi", "computer lab", "online learning"]
  },

  /* ── Government & Legal ── */
  "social welfare department": {
    answer: "🏛️ Department of Social Welfare, UP & AITD:\n\n• AITD is established and operated under the Dept. of Social Welfare, Govt. of UP\n• Provides: Funding, oversight of PwD welfare schemes, post-matric scholarships for SC/ST\n• AITD's Director is appointed by UP Government / Social Welfare Dept\n• Students can escalate unresolved AITD issues to Social Welfare Dept\n• Fee reimbursement for eligible students managed through this department",
    department: "Admin / Director's Office",
    email: "director@aitdkanpur.ac.in",
    links: { "UP Social Welfare": "https://socialwelfare.up.gov.in" },
    followUp: ["about aitd", "scholarship", "disability support"]
  },
  "ugc recognition": {
    answer: "📋 UGC Recognition of AITD Kanpur:\n\n• Recognized under Section 2(f) of the UGC Act, 1956\n• Implications:\n  - Degree recognized by UGC and all Indian universities\n  - Eligible for UGC-funded scholarships\n  - AKTU-issued degree valid for jobs, higher studies, government exams\n• UGC mandates IQAC, anti-ragging, ICC, and other student welfare cells\n• AITD is also affiliated with AKTU (state technical university)\n\nYour B.Tech degree from AITD/AKTU is nationally recognized!",
    department: "Admin / Academic Section",
    email: "admin@aitdkanpur.ac.in",
    links: { "UGC Website": "https://www.ugc.ac.in" },
    followUp: ["about aitd", "degree certificate", "aktu"]
  },
  "world bank project": {
    answer: "🌐 World Bank-Assisted Project — AITD's Origin:\n\n• AITD Kanpur established in 1997 under a World Bank-assisted project for technical education\n• Key outcomes of the project:\n  - Construction of barrier-free campus infrastructure\n  - Establishment of modern laboratories\n  - Faculty training programs\n  - Development of inclusive education curriculum\n• World Bank funding helped create AITD's purpose-built accessible campus — superior for PwD students\n• This foundation reflects AITD's commitment to quality, inclusive technical education.",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["institute history", "campus", "about aitd"]
  },

  /* ── Career & Skills ── */
  "aptitude test": {
    answer: "🧠 Aptitude Test Preparation at AITD Kanpur:\n\n• Aptitude tests are key in campus placement drives\n• Types: Quantitative Aptitude, Logical Reasoning, Verbal Ability, Data Interpretation\n• TPC conducts aptitude training before placement season\n• Recommended resources:\n  - R.S. Aggarwal books (Quant + Logical Reasoning)\n  - IndiaBix.com — free online practice\n  - Freshersworld.com — company-specific papers\n• Practice daily: 30–60 min from 5th semester onwards\n• Mock tests: TCS NQT, AMCAT, eLitmus",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "tpc", "career guidance"]
  },
  "coding skills": {
    answer: "💻 Coding Skills Development at AITD Kanpur:\n\n• Programming courses: C, C++, Java, Python, Data Structures\n• Self-learning platforms:\n  - GeeksforGeeks — DSA and placement prep\n  - LeetCode — competitive programming\n  - HackerRank — practice and certifications\n  - Coding Ninjas / Striver's DSA — structured DSA course\n• NPTEL certifications in Python, Java, Data Science available\n• Computer labs available for self-practice (extended hours)\n\n💡 Start coding from 1st year — consistency is key!",
    department: "CSE / IT Department",
    email: "cse@aitdkanpur.ac.in",
    followUp: ["computer lab", "online learning", "placement drive", "nptel"]
  },
  "communication skills": {
    answer: "🗣️ Communication Skills Development at AITD Kanpur:\n\n• TPC workshops cover:\n  - English communication and spoken English\n  - Group Discussion (GD) techniques\n  - Personal Interview (PI) preparation\n  - Presentation skills and body language\n• English language labs may be available for practice\n• NPTEL courses on Communication Skills recommended\n• For sign language users: Interpreter support available\n• Hearing/speech impaired students: Equal participation accommodated",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "career guidance", "workshop"]
  },
  "certificate courses": {
    answer: "📜 Certificate Courses for AITD Students:\n\n• Options:\n  1. NPTEL (Free, IITs) — nptel.ac.in\n  2. SWAYAM MOOCs — swayam.gov.in\n  3. Google Certifications: Digital Marketing, Cloud Skills Boost\n  4. Microsoft Learn: Azure, AI certifications\n  5. Oracle Academy: Java, Database\n  6. Cisco NetAcad: Networking (CCNA foundation)\n  7. Coursera / edX: International certifications\n• AKTU allows credit transfer for some NPTEL courses\n• TPC values certifications in placement screening\n\nAim for 2–3 online certifications by 3rd year!",
    department: "Academic / TPC",
    email: "tpc@aitdkanpur.ac.in",
    links: { "NPTEL": "https://nptel.ac.in", "SWAYAM": "https://swayam.gov.in" },
    followUp: ["nptel", "online learning", "placement drive"]
  },
  "linkedin profile": {
    answer: "💼 LinkedIn Profile Building for AITD Students:\n\n• LinkedIn is essential for off-campus jobs and networking\n• TPC workshops cover LinkedIn profile optimization\n• Key sections: Photo, Headline, About, Education, Skills, Projects, Experience\n• Connect with professors, alumni, industry professionals, recruiters\n• Follow companies you want to work at\n• LinkedIn Learning: Free courses (Student discount available)\n• LinkedIn is screen-reader compatible — accessible for PwD students\n\n💡 Create your LinkedIn profile in 1st year itself!",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    links: { "LinkedIn": "https://www.linkedin.com" },
    followUp: ["resume", "placement drive", "alumni mentorship"]
  },

  /* ── Disability-Specific ── */
  "visual impairment support": {
    answer: "👁️ Support for Visually Impaired Students at AITD:\n\n• Screen readers: NVDA (free), JAWS in computer labs\n• Braille materials available for select subjects\n• Scribe + extra time (20 min/hr) in all exams\n• Large-print materials on request\n• Tactile campus pathways for navigation\n• Priority hostel room on ground floor\n• Faculty sensitized for inclusive teaching\n\nContact Equal Opportunity Cell on Day 1 to set up all accommodations.",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["assistive technology", "scribe policy", "disability support", "n list"]
  },
  "hearing impairment support": {
    answer: "👂 Support for Hearing Impaired / Deaf Students at AITD:\n\n• Sign language interpretation available in select sessions\n• Written communication mode with faculty\n• Front-row seating for lip-reading\n• Hearing loop systems in select areas\n• SMS/WhatsApp preferred for official communication\n• Exams: Written answers; extra time per UGC norms\n• Architectural Assistantship diploma highly suitable for hearing-impaired students\n\nApproach Equal Opportunity Cell to arrange classroom accommodations.",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "assistive technology", "architectural assistantship"]
  },
  "locomotor disability support": {
    answer: "🦽 Support for Students with Locomotor Disability at AITD:\n\n• Fully barrier-free campus: ramps, wide doorways, no steps\n• Ground-floor hostel room priority for wheelchair users\n• Accessible washrooms throughout campus\n• Special transport arrangements for severe mobility impairment\n• ADIP scheme for wheelchairs, tricycles, callipers, crutches\n• Exam scribe available if disability affects writing\n• Prosthetic limb support: Expert assistance unique to AITD\n• Alternative input devices in computer labs",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["barrier free campus", "adip scheme", "disability support", "hostel"]
  },
  "artificial limb support": {
    answer: "🦾 Artificial Limb & Prosthetic Support at AITD Kanpur:\n\n• Expert assistance for artificial limbs — a UNIQUE feature of AITD\n• ALIMCO camps organized on campus:\n  - Fitting/trial of prosthetics and callipers\n  - Tricycles and motorized wheelchairs\n  - Repair and maintenance of existing prosthetics\n• ADIP scheme: Free/subsidized prosthetics for eligible PwD students\n• ALIMCO: Govt. of India undertaking under Ministry of SJ&E",
    department: "Equal Opportunity Cell / Admin",
    email: "eoc@aitdkanpur.ac.in",
    links: { "ALIMCO": "https://www.alimco.in", "ADIP Scheme": "https://disabilityaffairs.gov.in" },
    followUp: ["adip scheme", "disability support", "medical"]
  },

  /* ── Research & Innovation ── */
  "research publications": {
    answer: "📄 Research Publications at AITD Kanpur:\n\n• Focus areas: Assistive technology, inclusive design, embedded systems, biomedical engineering, chemical processes\n• Students can co-author research papers with faculty from 3rd year onwards\n• Conferences: National and AKTU-level conferences\n• Publication platforms: IEEE Xplore, Springer, Elsevier, national journals\n• Research grants: DST, DBT, SERB, CSIR funding\n• IIC promotes student research projects\n• NIRF data includes research output — contributes to ranking",
    department: "Research Cell",
    email: "research@aitdkanpur.ac.in",
    followUp: ["research", "iic", "project submission", "nirf"]
  },
  "innovation cell": {
    answer: "💡 Institution's Innovation Council (IIC) at AITD Kanpur:\n\n• Established under MoE's Innovation Cell\n• Key activities:\n  - Ideathons, hackathons, innovation challenges\n  - Student product ideation mentoring\n  - Connecting to AKTU Innovation Hub, NITI Aayog's AIM\n  - Patent awareness and IP registration guidance\n  - Startup India registration support\n• Atal Lab on campus supports IIC activities\n• IIC events count toward NIRF Outreach & Innovation scores\n\nContact IIC Convener (faculty) to join innovation programs.",
    department: "IIC / Innovation Cell",
    email: "innovation@aitdkanpur.ac.in",
    followUp: ["iic", "atal lab", "startup", "technical fest"]
  },
  "patent": {
    answer: "🔒 Patent Filing Guidance at AITD Kanpur:\n\n• Students and faculty can file patents for innovative inventions\n• Indian Patent: Via Indian Patent Office (ipindia.gov.in)\n• Steps: Prior art search → Invention disclosure → Patent application → Examination → Grant\n• Free patent filing assistance for students under MoE/AKTU schemes\n• Student inventors retain co-inventor rights\n• Especially relevant for: Assistive technology, embedded systems, biotech inventions\n• AKTU has patent support cell for affiliated colleges",
    department: "IIC / Research Cell",
    email: "innovation@aitdkanpur.ac.in",
    links: { "Indian Patent Office": "https://ipindia.gov.in" },
    followUp: ["research publications", "innovation cell", "iic"]
  },

  /* ── Committees & Policies ── */
  "equal opportunity office": {
    answer: "♿ Equal Opportunity Office (EOO) at AITD Kanpur:\n\n• Mandated by UGC and RPWD Act 2016\n• Functions:\n  - Implementing PwD reservation policy\n  - Providing academic accommodations\n  - Addressing disability-related discrimination\n  - Organizing disability awareness programs\n  - Facilitating ADIP camp access and UDID drives\n  - Coordinating scribe and extra time with Exam Cell\n• Students must register with EOC at start of course\n• Contact: eoc@aitdkanpur.ac.in\n\nEOC registration is the first step to accessing all PwD support!",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    followUp: ["disability support", "adip scheme", "scribe policy", "udid card"]
  },
  "anti ragging committee": {
    answer: "🛡️ Anti-Ragging Committee at AITD Kanpur:\n\n• Zero tolerance — mandated by UGC/AKTU\n• Committee: Director, faculty, students, non-teaching staff\n• Functions:\n  - Prevent ragging through campus monitoring\n  - Anti-ragging awareness during freshers' orientation\n  - Act on complaints within 24 hours\n  - Surprise checks in hostel and campus\n• If you face ragging:\n  1. Contact Committee immediately\n  2. National Helpline: 1800-180-5522 (toll-free, 24x7)\n  3. Online: antiragging.in\n  4. Police: 100\n\nComplainant identity is FULLY PROTECTED.",
    department: "Anti-Ragging Committee",
    email: "antiragging@aitdkanpur.ac.in",
    links: { "Anti-Ragging Portal": "https://www.antiragging.in" },
    followUp: ["anti ragging", "counselling", "freshers orientation"]
  },
  "internal audit": {
    answer: "📊 Internal Audit & Financial Transparency at AITD:\n\n• Regular internal and external audits as a government institution\n• Audits ensure proper use of government grants, fee collections, scholarship disbursals\n• Part of IQAC/NAAC documentation\n• NIRF data includes Financial Resources & Utilization parameters\n• Students can request fee receipt copies from Admin\n• Government grants audited by CAG (Comptroller & Auditor General)\n\nFor fee or scholarship disbursement issues, contact Accounts Section.",
    department: "Accounts Section / Admin",
    email: "accounts@aitdkanpur.ac.in",
    followUp: ["fee structure", "scholarship", "iqac"]
  },

  /* ── Online Resources ── */
  "aktu innovation hub": {
    answer: "🚀 AKTU Innovation Hub — For AITD Students:\n\n• Run by AKTU, Lucknow\n• AITD students can participate in AKTU Innovation Hub programs\n• Activities:\n  - Student startup incubation\n  - Innovation competitions\n  - Investor and industry mentorship\n  - Seed funding for promising ideas\n• AITD's IIC connects students to AKTU Innovation Hub events\n• Assistive technology innovations especially welcome",
    department: "IIC / Innovation Cell",
    email: "innovation@aitdkanpur.ac.in",
    links: { "AKTU": "https://aktu.ac.in" },
    followUp: ["innovation cell", "startup", "iic"]
  },
  "student feedback": {
    answer: "📝 Student Feedback System at AITD Kanpur:\n\n• IQAC collects anonymous student feedback on:\n  - Faculty teaching quality\n  - Curriculum and course content\n  - Infrastructure and facilities\n  - Administrative services\n• Feedback forms distributed at end of each semester\n• Online feedback via AKTU ERP may also be available\n• Results analyzed by IQAC — shared with HODs for improvement\n• Contributes to NAAC and NIRF assessment scores\n\nFill feedback honestly — it shapes AITD's continuous improvement!",
    department: "IQAC",
    email: "iqac@aitdkanpur.ac.in",
    followUp: ["iqac", "naac", "grievance"]
  },
  "parents teachers meeting": {
    answer: "👨‍👩‍👧‍👦 Parent-Teacher Meeting (PTM) at AITD Kanpur:\n\n• Organized periodically (typically after sessional exams)\n• Parents meet: Class Counsellor, subject teachers, HOD (for serious concerns)\n• Topics: Attendance, marks, behavior, career guidance\n• Important for students with attendance shortage or backlog\n• Parents can discuss PwD academic accommodations with HOD\n• Dates announced via notice board and communication groups",
    department: "Academic Department",
    email: "academics@aitdkanpur.ac.in",
    followUp: ["attendance policy", "class counsellor", "hod"]
  },
  "campus placement process": {
    answer: "📋 Campus Placement Process at AITD Kanpur:\n\n• Process:\n  1. TPC announces drive (company, date, eligibility)\n  2. Eligible students register\n  3. Aptitude test (Round 1)\n  4. Technical interview (Round 2)\n  5. HR interview (Round 3)\n  6. Offer letter / joining date\n• Pre-placement: TPC runs 2–3 weeks of training before season\n• Documents: Resume (2 copies), ID proof, all marksheets, photo\n• PwD dress accommodations considered\n\nStart preparation from 5th semester — don't wait for final year!",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["placement drive", "aptitude test", "resume", "tpc"]
  },
  "off campus placement": {
    answer: "🌐 Off-Campus Placement for AITD Students:\n\n• Methods:\n  - LinkedIn job applications\n  - Company career portals (TCS, Infosys, Wipro iBegin)\n  - Naukri.com, Indeed, Internshala, Unstop portals\n  - AMCAT and eLitmus scores (widely accepted)\n  - Government portals: naukri.gov.in, sarkariresult.com\n  - UPSC/SSC/State PSC for government service\n• PwD students: Extra 4% horizontal reservation in all government jobs\n• Freelancing: Upwork, Fiverr for tech/design skills",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    links: { "AMCAT": "https://www.myamcat.com", "Internshala": "https://internshala.com" },
    followUp: ["placement drive", "government jobs", "linkedin profile"]
  },
  "government jobs": {
    answer: "🏛️ Government Jobs for AITD Engineering Graduates:\n\n• GATE-based PSU recruitment: BHEL, NTPC, HPCL, BPCL, IOCL, ONGC, GAIL, BEL, HAL\n• SSC JE (Junior Engineer): Civil, Electrical, Mechanical graduates\n• UPPCL / UPRVUNL: UP state electricity board\n• DRDO / ISRO: Scientist/Engineer B posts\n• Indian Railways (RRB JE/SSE): Technical posts\n• State PWD: Junior Engineer posts\n• UPSC ESE (Engineering Services): Prestigious IES posts\n\n• PwD Reservation: 4% horizontal reservation in ALL government recruitments\n• Prepare from 3rd year for GATE and SSC JE exams.",
    department: "Career Guidance Cell",
    email: "careers@aitdkanpur.ac.in",
    followUp: ["gate preparation", "higher education", "placement drive"]
  },
  "internshala": {
    answer: "💻 Internshala & Online Internship Platforms for AITD Students:\n\n• Internshala (internshala.com): 50,000+ internships — paid and unpaid\n• Work-from-home internships available (great for mobility-impaired students)\n• Stipend: ₹2,000 – ₹25,000/month depending on company and role\n• Unstop (formerly Dare2Compete): Competitions, internships, jobs\n• LinkedIn: Job and internship listings\n• Government internships: NITI Aayog, Ministries (policy internships)\n• Apply from 2nd year — early experience boosts placement chances\n\nMake your Internshala profile complete with skills, projects, CGPA.",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    links: { "Internshala": "https://internshala.com", "Unstop": "https://unstop.com" },
    followUp: ["internship process", "placement drive", "linkedin profile"]
  },
  "psus": {
    answer: "🏭 PSU (Public Sector Undertaking) Recruitment for AITD Students:\n\n• Key PSUs recruiting via GATE:\n  - BHEL, NTPC, HPCL, BPCL, IOCL, ONGC, GAIL, PGCIL\n  - BEL, HAL, DRDO (Defence)\n  - SAIL, AAI (Airports Authority)\n• PwD Horizontal Reservation: 4% across ALL PSU recruitments\n• GATE score required + interview\n• Salary: ₹40,000 – ₹1,00,000/month (depending on PSU)\n• Job security, pension, housing, medical benefits included\n\nFor PSU preparation: Focus on GATE score + GD skills.",
    department: "Career Guidance Cell",
    email: "careers@aitdkanpur.ac.in",
    followUp: ["gate preparation", "government jobs", "higher education"]
  },
  "aitd website": {
    answer: "🌐 AITD Kanpur Official Website:\n\n• URL: www.aitd.ac.in\n• Key sections:\n  - About AITD, Vision & Mission\n  - Academic programs (B.Tech and Diploma)\n  - Admissions (JEE Main / JEECUP process)\n  - Faculty profiles (Degree & Diploma wing)\n  - NIRF submitted data (IR-E-C-46823)\n  - Notifications & Announcements\n  - Guest faculty / job vacancies\n  - Results and academic calendar\n  - IQAC and quality reports\n  - Anti-ragging and ICC policies\n• Check regularly for latest admission, fee, and exam notices",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    links: { "AITD Official Website": "https://www.aitd.ac.in", "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["about aitd", "admission", "erp portal", "nirf"]
  },
  "guest faculty": {
    answer: "👩‍🏫 Guest Faculty Recruitment at AITD Kanpur:\n\n• AITD periodically recruits Guest Faculty for various departments\n• Positions: Guest Lecturer, Visiting Professor, Project Staff\n• Qualifications: B.Tech/M.Tech in relevant branch + NET/GATE (for some posts)\n• Pay: As per UGC/State Government guest faculty norms\n• Duration: Semester-wise or project-based contracts\n• Recruitment notices: aitd.ac.in (Notifications section)\n• Preference may be given to candidates with PwD-inclusive teaching experience",
    department: "Admin / HR Section",
    email: "admin@aitdkanpur.ac.in",
    links: { "AITD Notifications": "https://www.aitd.ac.in" },
    followUp: ["about aitd", "hod", "departments"]
  },
  "alimco": {
    answer: "🏭 ALIMCO (Artificial Limbs Manufacturing Corporation of India):\n\n• Government of India undertaking under Ministry of SJ&E\n• Manufactures and distributes assistive devices for PwD\n• AITD organizes ALIMCO camps on campus periodically\n• Devices: Artificial limbs, callipers, wheelchairs, tricycles, hearing aids, white canes, Braille kits\n• FREE or subsidized under ADIP scheme (40%+ disability, income ≤₹2 lakh for free)\n• UDID/CMO disability certificate required",
    department: "Equal Opportunity Cell / Admin",
    email: "eoc@aitdkanpur.ac.in",
    links: { "ALIMCO Official": "https://www.alimco.in" },
    followUp: ["adip scheme", "artificial limb support", "disability support"]
  },
  "sign language": {
    answer: "🤟 Sign Language Support at AITD Kanpur:\n\n• Indian Sign Language (ISL) is the primary sign language for Deaf students\n• ISL interpreters available for key lectures, orientation, counselling (on request)\n• ISLRTC resources: ISL dictionary app, online learning courses\n• Students can request ISL interpreters through Equal Opportunity Cell\n• Faculty sensitized for inclusive teaching for hearing-impaired students\n• Architectural Assistantship diploma suitable for Deaf students",
    department: "Equal Opportunity Cell",
    email: "eoc@aitdkanpur.ac.in",
    links: { "ISLRTC": "https://www.islrtc.nic.in" },
    followUp: ["hearing impairment support", "disability support", "assistive technology"]
  },
  "urise portal": {
    answer: "🖥️ URISE Portal — For AITD Diploma & B.Tech Students:\n\n• URL: urise.up.gov.in\n• Managed by AKTU + BTEUP for UP technical students\n• Services:\n  - Online classes and video lectures\n  - Digital study materials\n  - Internship registration\n  - E-library resources\n  - Career counselling\n  - Enrollment tracking\n• Free registration with enrollment number\n• All AITD diploma students should register on Day 1",
    department: "Academic / Diploma Wing",
    email: "admin@aitdkanpur.ac.in",
    links: { "URISE Portal": "https://urise.up.gov.in" },
    followUp: ["diploma programs", "online learning", "erp portal"]
  },
  "aktu examination rules": {
    answer: "📋 AKTU Examination Rules — For AITD Students:\n\n• Key rules:\n  1. Min. 75% attendance to fill exam form\n  2. Exam form + fee before deadline on ERP\n  3. Hall ticket must be downloaded before exam\n  4. Mobile phones / electronic devices strictly prohibited\n  5. UFM (cheating) = cancellation of ALL semester papers\n  6. Carry valid ID card + hall ticket\n  7. Report 30 minutes before exam start time\n  8. Ink pen mandatory (pencil only for diagrams)\n  9. PwD: Declare accommodation needs before exam day\n  10. Result dispute: Apply revaluation within deadline on ERP",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    links: { "AKTU ERP": "https://erp.aktu.ac.in" },
    followUp: ["exam schedule", "exam form", "scribe policy", "revaluation"]
  },
  "ufm": {
    answer: "⚠️ UFM (Use of Unfair Means) in AKTU Exams — Warning:\n\n• UFM = cheating, copying, unauthorized material in exam hall\n• Consequences:\n  - ALL papers of that semester cancelled\n  - Debarred from exams for 1–2 semesters\n  - Disciplinary committee action\n  - Notation on academic record\n• Common UFM acts: Writing on body/bench, mobile in hall (even switched off), copying from neighbor, carrying chits\n• PwD scribes also monitored — unauthorized additions penalized\n\n❌ Never risk your career for UFM. Study and prepare honestly.",
    department: "Examination Cell",
    email: "exams@aitdkanpur.ac.in",
    followUp: ["theory exam", "exam schedule", "aktu examination rules"]
  },
  "internship stipend": {
    answer: "💵 Internship Stipend for AITD Students:\n\n• Stipend range by company type:\n  - Top tech (Microsoft, Google level): ₹40,000 – ₹1,00,000/month\n  - Mid-tier IT: ₹10,000 – ₹30,000/month\n  - Startups: ₹5,000 – ₹20,000/month\n  - Core engineering/manufacturing: ₹3,000 – ₹15,000/month\n  - Government/PSU internship: ₹5,000 – ₹15,000/month\n  - Unpaid: Also common — valuable for experience\n• Remote internships: Great for PwD students with mobility challenges\n\nEven unpaid internships add great resume value!",
    department: "Training & Placement Cell",
    email: "tpc@aitdkanpur.ac.in",
    followUp: ["internship process", "internshala", "placement drive"]
  },
  "sports secretary": {
    answer: "🏆 Sports Secretary at AITD Kanpur:\n\n• Known Sports Secretaries: Abhinay Singh & Richa Tripathi\n• Responsibilities:\n  - Organizing AAVEG annual sports festival\n  - Managing sports equipment and booking\n  - Coordinating inter-dept. and inter-college sports\n  - Selecting AITD teams for AKTU inter-university competitions\n• For sports equipment loan or event registration: Contact Sports Secretary\n• AITD participates in AKTU-level sports competitions\n\nContact: tripathiricha300@gmail.com | sabhinay79@gmail.com",
    department: "Sports Department",
    email: "tripathiricha300@gmail.com",
    followUp: ["sports", "aaveg", "sports facility"]
  },
  "cultural secretary": {
    answer: "🎭 Cultural Secretary at AITD Kanpur:\n\n• Leads all cultural activities at AITD\n• Responsibilities:\n  - Organizing SHANKHANAD (3-day cultural festival)\n  - Planning Freshers' Party, Farewell, national day events\n  - Managing cultural club activities\n  - Coordinating with admin for permissions and budget\n  - Selecting students for inter-college cultural competitions\n• Contact for: Participating in events, volunteering, starting new cultural clubs\n\nContact: priyanshusinghsikarwar12@gmail.com | Chalnabae@gmail.com",
    department: "Cultural Department",
    email: "priyanshusinghsikarwar12@gmail.com",
    followUp: ["cultural event", "shankhanad", "student council"]
  },
  "independence day": {
    answer: "🇮🇳 Independence Day (15 August) at AITD Kanpur:\n\n• Flag hoisting by Director/Principal — usually 8:30 AM\n• Parade and cultural programs\n• NCC and NSS cadets participate prominently\n• Patriotic songs, speeches, cultural performances\n• Distribution of sweets\n• Attendance generally compulsory for students on campus\n\nRepublic Day (26 January) is celebrated with equal importance.",
    department: "Admin / Student Affairs",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["cultural event", "nss", "ncc"]
  },
  "republic day": {
    answer: "🇮🇳 Republic Day (26 January) at AITD Kanpur:\n\n• Marks India's Constitution coming into force (1950)\n• Special significance at AITD — named after Dr. B.R. Ambedkar, chief architect of India's Constitution\n• Events: Flag hoisting, NCC parade, NSS activities, cultural performances, student awards\n• NCC cadets may participate in district-level Republic Day parade\n• Attendance compulsory for on-campus students",
    department: "Admin / NCC Cell",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["ncc", "nss", "cultural event"]
  },
  "teachers day": {
    answer: "👩‍🏫 Teacher's Day (5 September) at AITD Kanpur:\n\n• Celebrated on birthday of Dr. Sarvepalli Radhakrishnan\n• Students organize programs to honor teachers\n• Activities:\n  - Students take over select classes (fun tradition)\n  - Cultural programs dedicated to teachers\n  - Appreciation awards from students\n  - Thank-you messages and mementos\n• Student Council leads Teacher's Day organization\n\nA cherished tradition at AITD Kanpur!",
    department: "Student Affairs / Cultural Dept",
    email: "studentaffairs@aitdkanpur.ac.in",
    followUp: ["cultural event", "student council", "about aitd"]
  },
  "dr ambedkar": {
    answer: "🎓 Dr. B.R. Ambedkar — The Inspiration Behind AITD:\n\n• Full Name: Dr. Bhimrao Ramji Ambedkar (14 April 1891 – 6 December 1956)\n• Known as: Babasaheb Ambedkar\n• Roles: Jurist, Economist, Politician, Social Reformer, Architect of Indian Constitution\n• Why AITD is named after him:\n  - Championed rights of marginalized communities including persons with disabilities\n  - Believed education is the key instrument of social emancipation\n  - AITD's mission of inclusive education for Divyangjan embodies his philosophy\n• Ambedkar Jayanti (14 April): Celebrated on campus with programs and tributes\n\n🌟 'Educate, Agitate, Organize' — Dr. B.R. Ambedkar",
    department: "Admin Section",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["institute history", "about aitd", "disability support"]
  },
  "ambedkar jayanti": {
    answer: "🌹 Ambedkar Jayanti (14 April) at AITD Kanpur:\n\n• National holiday — birth anniversary of Dr. B.R. Ambedkar\n• Special significance at AITD — named after Dr. Ambedkar\n• Events:\n  - Floral tribute at Dr. Ambedkar's portrait/statue\n  - Speeches on his life, Constitution, and social equality\n  - Essay competitions and poster-making on Ambedkarite philosophy\n  - Cultural programs reflecting values of equality, liberty, fraternity\n• NSS volunteers participate in social outreach activities\n• Reinforces AITD's founding mission of inclusive technical education\n\n'Jai Bhim!' — Saluting Dr. Ambedkar's legacy at AITD Kanpur.",
    department: "Admin / Student Affairs",
    email: "admin@aitdkanpur.ac.in",
    followUp: ["dr ambedkar", "institute history", "nss"]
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
  "attendance policy":"📊 Attendance", "guest lecture":"🎤 Guest Lecture",
  "nirf":"📊 NIRF", "institute history":"🏛️ History", "campus":"🏫 Campus",
  "atal lab":"💡 Atal Lab", "btech programs":"🎓 B.Tech Programs",
  "cse department":"💻 CSE Dept.", "ai ml":"🤖 AI & ML",
  "electronics engineering":"⚡ Electronics Engg.", "biotechnology":"🧬 Biotechnology",
  "chemical engineering":"⚗️ Chemical Engg.", "information technology":"💻 IT Dept.",
  "diploma programs":"📜 Diploma", "architectural assistantship":"🏗️ Arch. Assistantship",
  "modern office management":"📋 MOM & SP", "diploma cse":"💻 Diploma CSE",
  "fee non divyangjan":"💰 General Fee", "divyangjan fee":"💰 PwD Fee",
  "lateral entry":"📋 Lateral Entry", "seat reservation":"🪑 Seat Reservation",
  "placement statistics":"📊 Placement Stats", "top recruiters":"🏢 Top Recruiters",
  "tpc":"🎯 TPC", "salary package":"💸 Salary", "jee main admission":"📋 JEE Admission",
  "jeecup diploma admission":"📋 JEECUP", "disability certificate":"📄 Disability Cert.",
  "udid card":"🪪 UDID Card", "adip scheme":"🦾 ADIP Scheme",
  "up scholarship portal":"🎓 UP Scholarship", "pwd scholarship":"♿ PwD Scholarship",
  "barrier free campus":"♿ Barrier-Free Campus", "hostel food":"🍽️ Hostel Food",
  "hostel warden":"🏠 Hostel Warden", "library digital":"💻 Digital Library",
  "n list":"📖 N-LIST", "erp portal":"🖥️ ERP Portal",
  "class counsellor":"👩‍🏫 Class Counsellor", "hod":"🏛️ HOD",
  "academic calendar":"📅 Academic Calendar", "sessional exam":"📝 Sessional Exam",
  "theory exam":"📃 Theory Exam", "scribe policy":"✍️ Scribe Policy",
  "extra time exam":"⏰ Extra Time", "freshers orientation":"🎉 Freshers Orientation",
  "student union":"🏛️ Student Union", "hostel rules":"📜 Hostel Rules",
  "internet facility":"📶 Internet", "social welfare department":"🏛️ Social Welfare",
  "ugc recognition":"📋 UGC Recognition", "world bank project":"🌐 World Bank Project",
  "aptitude test":"🧠 Aptitude Test", "coding skills":"💻 Coding Skills",
  "communication skills":"🗣️ Comm. Skills", "certificate courses":"📜 Cert. Courses",
  "linkedin profile":"💼 LinkedIn", "visual impairment support":"👁️ Visual Support",
  "hearing impairment support":"👂 Hearing Support", "locomotor disability support":"🦽 Locomotor Support",
  "artificial limb support":"🦾 Prosthetic Support", "research publications":"📄 Research Pubs.",
  "innovation cell":"💡 Innovation Cell", "patent":"🔒 Patent",
  "equal opportunity office":"♿ EOO", "anti ragging committee":"🛡️ Anti-Ragging Comm.",
  "internal audit":"📊 Internal Audit", "aktu innovation hub":"🚀 AKTU Innovation",
  "student feedback":"📝 Student Feedback", "parents teachers meeting":"👨‍👩‍👧‍👦 PTM",
  "campus placement process":"📋 Placement Process", "off campus placement":"🌐 Off-Campus",
  "government jobs":"🏛️ Govt. Jobs", "internshala":"💻 Internshala",
  "psus":"🏭 PSUs", "aitd website":"🌐 AITD Website", "guest faculty":"👩‍🏫 Guest Faculty",
  "alimco":"🏭 ALIMCO", "sign language":"🤟 Sign Language",
  "urise portal":"🖥️ URISE Portal", "aktu examination rules":"📋 Exam Rules",
  "ufm":"⚠️ UFM Policy", "internship stipend":"💵 Internship Stipend",
  "sports secretary":"🏆 Sports Secretary", "cultural secretary":"🎭 Cultural Secretary",
  "independence day":"🇮🇳 Independence Day", "republic day":"🇮🇳 Republic Day",
  "teachers day":"👩‍🏫 Teachers Day", "dr ambedkar":"🎓 Dr. Ambedkar",
  "ambedkar jayanti":"🌹 Ambedkar Jayanti"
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