const careerData = {
  "Software Developer": ["C++","Python","Java","Data Structures","Algorithms","Object-Oriented Programming","Git and GitHub","SQL","Debugging","Problem Solving"],
  "Web Developer": ["HTML","CSS","JavaScript","Responsive Design","DOM Manipulation","Git and GitHub","React Basics","APIs","Web Accessibility","Browser Developer Tools"],
  "Data Analyst": ["Excel","SQL","Python","Pandas","Data Cleaning","Data Visualisation","Statistics","Power BI","Exploratory Data Analysis","Communication"],
  "AI / ML Engineer": ["Python","Linear Algebra","Statistics","NumPy","Pandas","Machine Learning","Data Preprocessing","Model Evaluation","Deep Learning Basics","Git and GitHub"],
  "Cybersecurity Analyst": ["Networking Basics","Linux","Operating Systems","Security Fundamentals","Threat Analysis","Firewalls","Encryption","Vulnerability Assessment","Incident Response","Security Monitoring"],
  "Cloud Engineer": ["Cloud Computing Basics","AWS or Azure","Linux","Networking","Virtual Machines","Docker","CI/CD","Cloud Storage","Identity and Access Management","Monitoring and Scaling"],
  "UI/UX Designer": ["User Research","Wireframing","Prototyping","Figma","Typography","Colour Theory","Visual Hierarchy","Responsive Design","Usability Testing","Design Systems"],
  "Mobile App Developer": ["Kotlin or Java","Dart","Flutter or Android SDK","UI Layouts","APIs","Firebase","Local Storage","App Testing","Git and GitHub","App Permissions"],
  "Database Administrator": ["SQL","Database Design","Primary and Foreign Keys","Normalisation","Joins and Queries","Indexing","Backup and Recovery","Transactions and ACID","Database Security","Performance Monitoring"]
};

const quizBanks = {
  "Software Developer": [
    ["What is the main purpose of an algorithm?",["To decorate a program","To define steps for solving a problem","To store images","To style a webpage"],1],
    ["Which data structure follows LIFO?",["Queue","Array","Stack","Linked list"],2],
    ["What does OOP stand for?",["Object-Oriented Programming","Open Output Process","Order of Operations","Online Operating Platform"],0],
    ["Which is commonly used to track code changes?",["PowerPoint","Git","Paint","Calculator"],1],
    ["What is debugging?",["Writing documentation only","Deleting a project","Designing a logo","Finding and fixing code errors"],3],
    ["Which loop checks its condition before each iteration?",["while loop","do-while loop only","switch statement","break statement"],0],
    ["What is a function?",["A type of monitor","A database row","A reusable block of code","A file extension"],2],
    ["Which concept hides internal implementation details?",["Inheritance","Encapsulation","Iteration","Compilation"],1],
    ["What is an API?",["A programming font","A computer component","A type of loop","A way for software systems to communicate"],3],
    ["What is a variable used for?",["To store a value","To cool a processor","To connect a monitor","To format a document"],0]
  ],
  "Web Developer": [
    ["What does HTML mainly define?",["Database queries","Webpage structure","Server hardware","Image compression"],1],
    ["What is CSS used for?",["Styling web pages","Managing databases","Writing operating systems","Sending emails"],0],
    ["Which language adds interactivity to webpages?",["SQL","C","JavaScript","XML"],2],
    ["What does responsive design help with?",["Increasing file size","Removing navigation","Restricting screen sizes","Adapting layouts to different devices"],3],
    ["Which HTML element creates a hyperlink?",["<a>","<p>","<h1>","<table>"],0],
    ["What does DOM stand for?",["Data Object Mode","Document Object Model","Digital Output Method","Design Order Map"],1],
    ["Which CSS property changes text colour?",["font-style","padding","color","display"],2],
    ["What is the purpose of Git?",["Editing photos","Creating animations","Hosting email","Tracking code changes"],3],
    ["What is an API commonly used for?",["Exchanging data between systems","Changing screen brightness","Styling headings","Compressing folders"],0],
    ["Which HTML attribute provides alternative text for an image?",["href","alt","srcset","target"],1]
  ],
  "Data Analyst": [
    ["What is the primary purpose of data cleaning?",["Adding random values","Making charts colourful","Finding and correcting data issues","Deleting all records"],2],
    ["Which language is widely used to query relational data?",["CSS","HTML","C++","SQL"],3],
    ["What is a spreadsheet commonly useful for?",["Organising and analysing tabular data","Building a processor","Managing network cables","Editing operating systems"],0],
    ["What does the mean represent?",["The middle value","The arithmetic average","The most frequent value","The data range"],1],
    ["Which Python library is widely used for tabular data?",["Turtle","Pygame","Pandas","Tkinter"],2],
    ["What is a dashboard?",["A programming language","A database key","A type of server","A visual summary of key information"],3],
    ["What does a bar chart compare?",["Values across categories","Only written paragraphs","Network protocols","File permissions"],0],
    ["What is an outlier?",["The average value","A value unusually far from others","A column heading","A duplicate chart"],1],
    ["What is exploratory data analysis?",["Deleting the dataset","Publishing an app","Examining data to understand patterns","Encrypting a hard drive"],2],
    ["Why communicate findings clearly?",["To hide uncertainty","To avoid analysis","To increase dataset size","To help others understand evidence and decisions"],3]
  ],
  "AI / ML Engineer": [
    ["What is machine learning?",["A method where systems learn patterns from data","A type of monitor","A database backup","A web styling language"],0],
    ["Which language is widely used in machine learning?",["CSS","Python","HTML","SQL only"],1],
    ["What is a dataset?",["A user interface","A programming loop","A collection of data","A network cable"],2],
    ["What is supervised learning based on?",["No data","Only random guesses","Unlabelled data only","Examples with known target labels"],3],
    ["What is overfitting?",["A model memorising training data and generalising poorly","A model running out of disk space","A type of chart","A data backup method"],0],
    ["Why split data into training and test sets?",["To increase screen resolution","To evaluate performance on unseen data","To remove all features","To rename columns"],1],
    ["Which library is commonly used for numerical arrays in Python?",["Flask","BeautifulSoup","NumPy","Django"],2],
    ["What is classification?",["Sorting files by size","Compressing images","Creating a webpage","Predicting a category or class"],3],
    ["What does model evaluation measure?",["How well a model performs","The laptop colour","The number of folders","The code editor theme"],0],
    ["What is a feature in a dataset?",["A chart title only","An input variable used by a model","A computer fan","A file extension"],1]
  ],
  "Cybersecurity Analyst": [
    ["What is phishing?",["A backup technique","A programming framework","A social engineering attack that tricks users","A network topology"],2],
    ["What does a firewall help do?",["Create documents","Edit photos","Increase screen size","Filter network traffic"],3],
    ["What is encryption?",["Converting data into a protected encoded form","Deleting data permanently","Formatting a disk","Compressing a video"],0],
    ["What does HTTPS help provide?",["Faster typing","Encrypted communication between browser and website","More storage","Automatic backups"],1],
    ["What is a strong password practice?",["Using your name","Reusing one password everywhere","Using long, unique passwords","Sharing passwords with friends"],2],
    ["What is two-factor authentication?",["Two usernames","Two browsers","Two antivirus programs","Using a second verification factor"],3],
    ["What is malware?",["Malicious software","A secure protocol","A backup file","A design pattern"],0],
    ["What is a vulnerability?",["A software update","A weakness that may be exploited","A strong encryption key","A user guide"],1],
    ["What is security monitoring?",["Changing a wallpaper","Writing a poem","Observing systems for suspicious activity","Creating a spreadsheet"],2],
    ["What is the goal of penetration testing?",["Making a website colourful","Increasing screen brightness","Deleting user accounts","Finding security weaknesses through authorised testing"],3]
  ],
  "Cloud Engineer": [
    ["What is cloud computing?",["Delivery of computing services over the internet","A type of keyboard","A local text editor","A programming loop"],0],
    ["What does IaaS stand for?",["Internet as a Security","Infrastructure as a Service","Interface and Software","Internal Application System"],1],
    ["Which is a cloud platform?",["MS Paint","Notepad","Amazon Web Services (AWS)","Calculator"],2],
    ["What is a virtual machine?",["A physical cable","A spreadsheet","A website theme","A software-based computer environment"],3],
    ["What is Docker commonly used for?",["Containerising applications","Editing photos","Writing SQL queries","Designing logos"],0],
    ["What does scalability mean?",["Removing all users","Adjusting resources as demand changes","Changing a password","Compressing a document"],1],
    ["What is a cloud region?",["A browser extension","A coding style","A geographical area containing cloud infrastructure","A type of database key"],2],
    ["What does CI/CD help automate?",["Keyboard shortcuts","Image editing","Manual note taking","Software integration and delivery workflows"],3],
    ["What is cloud storage?",["Storing data on remote infrastructure accessed over a network","Saving only to paper","A type of processor","A screen setting"],0],
    ["Why use identity and access management?",["To design interfaces","To control who can access resources","To increase monitor size","To remove all backups"],1]
  ],
  "UI/UX Designer": [
    ["What does UX focus on?",["Server performance","Database indexing","User experience","Programming syntax"],2],
    ["What is a wireframe?",["A finished animation","A database table","A programming language","A basic layout blueprint"],3],
    ["Which tool is widely used for interface design?",["Figma","MySQL","Git Bash","PowerShell"],0],
    ["What does typography concern?",["Network security","Text appearance and arrangement","Database recovery","Cloud hosting"],1],
    ["What is a prototype?",["A final legal contract","A server backup","An interactive representation of a design","A programming error"],2],
    ["What is visual hierarchy?",["Removing all colour","Writing database queries","Making every item identical","Organising elements by importance"],3],
    ["Why is contrast important?",["It improves distinction and readability","It hides content","It removes navigation","It replaces user research"],0],
    ["What is user research?",["Writing code without users","Understanding users and their needs","Choosing random colours","Testing server speed"],1],
    ["What is usability testing?",["Creating a logo","Compressing images","Checking how easily people use a design","Changing a database"],2],
    ["What does responsive interface design aim to do?",["Work only on desktops","Remove all images","Prevent scrolling","Adapt layouts to different screen sizes"],3]
  ],
  "Mobile App Developer": [
    ["Which language is officially supported for Android development?",["JavaScript","Kotlin","PHP","CSS"],1],
    ["What is Flutter?",["A database server","An operating system","A UI development framework","A spreadsheet"],2],
    ["Which programming language is used by Flutter?",["SQL","HTML","Python","Dart"],3],
    ["What is an emulator?",["A virtual device used for testing","A database table","A design font","A network cable"],0],
    ["What is Firebase commonly used for?",["Image editing","Backend services for applications","Creating spreadsheets","Operating systems"],1],
    ["What is an API used for in a mobile app?",["Changing screen brightness","Charging the device","Communicating with other services","Formatting text only"],2],
    ["What is app testing?",["Choosing an app logo","Buying a mobile phone","Deleting source code","Checking app behaviour and finding errors"],3],
    ["What is a widget in Flutter?",["A building block of the user interface","A database password","A network port","A file extension"],0],
    ["Why is local storage used in mobile applications?",["To increase display size","To store data on the device","To replace the processor","To disable navigation"],1],
    ["What is the purpose of app permissions?",["To change font colour","To increase internet speed","To control access to device features and data","To create database tables"],2]
  ],
  "Database Administrator": [
    ["What does DBMS stand for?",["Digital Backup Memory Software","Data Browser Management Service","Database Machine Setup","Database Management System"],3],
    ["Which language is commonly used to query relational databases?",["SQL","CSS","HTML","Bash"],0],
    ["What is a primary key?",["A duplicate field","A field that uniquely identifies a record","A chart label","A backup folder"],1],
    ["What is database normalisation used for?",["Adding duplicate records","Increasing image quality","Reducing data redundancy","Changing passwords"],2],
    ["What does a foreign key do?",["Links related tables","Deletes all tables","Formats a document","Encrypts a monitor"],0],
    ["What is a database backup?",["A deleted table","A query error","A user interface","A copy of data for recovery"],3],
    ["What does SQL JOIN do?",["Deletes a database","Combines related rows from tables","Creates a chart","Changes a password"],1],
    ["What is a database index used for?",["Changing table colours","Deleting records","Improving data retrieval speed","Creating passwords"],2],
    ["What does ACID describe in database systems?",["Transaction properties","Web design principles","Network cables","Programming languages"],0],
    ["What is database recovery?",["Removing all user accounts","Changing the database name","Creating a website","Restoring data after a failure"],3]
  ]
};

const resources = [
  ["freeCodeCamp","Free coding tutorials and hands-on projects.","Learn web development, JavaScript and programming fundamentals.","https://www.freecodecamp.org/","f"],
  ["W3Schools","Beginner-friendly web technology references.","Practise HTML, CSS, JavaScript and SQL examples.","https://www.w3schools.com/","W"],
  ["Khan Academy","Free lessons across technical and academic subjects.","Strengthen maths, statistics and computing foundations.","https://www.khanacademy.org/","K"],
  ["The Odin Project","A structured, project-based web development curriculum.","Build practical skills through guided projects.","https://www.theodinproject.com/","O"],
  ["Coursera","Courses and guided learning from institutions and companies.","Explore certificates and structured career learning paths.","https://www.coursera.org/","C"],
  ["edX","Online courses covering technology and computer science.","Study programming, data and computer science topics.","https://www.edx.org/","e"]
];

const $ = id => document.getElementById(id);
let latestReport = null;
let quizState = {career:"", index:0, answers:[]};

function populateCareerSelects(){
  const options = Object.keys(careerData).map(c=>`<option value="${c}">${c}</option>`).join("");
  $("careerSelect").insertAdjacentHTML("beforeend",options);
  $("quizCareer").insertAdjacentHTML("beforeend",options);
}
function renderSkills(){
  const career = $("careerSelect").value;
  const holder = $("skillChecklist");
  $("skillsError").textContent = "";
  $("skillCount").textContent = "0 selected";
  if(!career){holder.className="skill-grid empty-state";holder.textContent="Choose a career specialisation to see its skill checklist.";return;}
  holder.className="skill-grid";
  holder.innerHTML = careerData[career].map((skill,i)=>`<label class="skill-option"><input type="checkbox" value="${skill}" name="skill"><span>${skill}</span></label>`).join("");
}
function updateSkillCount(){
  const count=document.querySelectorAll('#skillChecklist input:checked').length;
  $("skillCount").textContent=`${count} selected`;
}
function showView(view){
  if(!$(view)) view="dashboard";
  document.querySelectorAll(".view").forEach(s=>s.classList.toggle("active-view",s.id===view));
  document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.view===view));
  const titles={dashboard:"Overview",analyzer:"Skill Analyzer",report:"My Report",quiz:"Knowledge Quiz",learning:"Learning Hub"};
  $("pageTitle").textContent=titles[view]||"Overview";
  $("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function makeRoadmap(missing){
  const focus=missing.length?missing:[ "Build a small project","Practise problem solving","Review and document your work" ];
  const weeks=[
    ["Weeks 1–2","Build the foundation",`Study ${focus.slice(0,2).join(" and ")}. Use beginner lessons and make short notes.`],
    ["Weeks 3–4","Practise with purpose",`Work on exercises involving ${focus.slice(2,4).join(" and ")||focus[0]}. Apply what you learn in small tasks.`],
    ["Weeks 5–6","Create and review",`Build a small career-related project. Review your progress and update your skill checklist.`]
  ];
  $("roadmap").innerHTML=weeks.map((w,i)=>`<div class="roadmap-step"><span>${w[0].toUpperCase()}</span><strong>${w[1]}</strong><p>${w[2]}</p></div>`).join("");
}
function generateReport(name,career,selected){
  const all=careerData[career], missing=all.filter(s=>!selected.includes(s));
  const percent=Math.round(selected.length/all.length*100);
  latestReport={name,career,selected:[...selected],missing,percent,date:new Date().toLocaleDateString()};
  $("reportGreeting").textContent=`A snapshot for ${name}`;
  $("reportCareer").textContent=career+" · Generated "+latestReport.date;
  $("coverageValue").textContent=percent+"%";
  $("coverageBar").style.width=percent+"%";
  $("selectedValue").textContent=selected.length;
  $("missingValue").textContent=missing.length;
  $("knownList").innerHTML=selected.length?selected.map(s=>`<li>${escapeHTML(s)}</li>`).join(""):"<li>No skills selected yet.</li>";
  $("missingList").innerHTML=missing.length?missing.map(s=>`<li>${escapeHTML(s)}</li>`).join(""):"<li>You selected all checklist skills. Continue practising through projects.</li>";
  makeRoadmap(missing);
  $("emptyReport").classList.add("hidden");
  $("reportContent").classList.remove("hidden");
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
$("analyzerForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("studentName").value.trim(), career=$("careerSelect").value;
  const selected=[...document.querySelectorAll('#skillChecklist input:checked')].map(x=>x.value);
  $("nameError").textContent=name?"":"Please enter your name.";
  $("careerError").textContent=career?"":"Please choose a career specialisation.";
  $("skillsError").textContent=selected.length?"":"Select at least one skill to continue.";
  if(!name||!career||!selected.length)return;
  generateReport(name,career,selected);
  showView("report");
});
$("careerSelect").addEventListener("change",renderSkills);
$("skillChecklist").addEventListener("change",updateSkillCount);
$("resetAnalyzer").addEventListener("click",()=>setTimeout(()=>{renderSkills();$("nameError").textContent="";$("careerError").textContent="";$("skillsError").textContent="";},0));

function renderQuestion(){
  const questions=quizBanks[quizState.career],q=questions[quizState.index];
  $("questionCounter").textContent=`Question ${quizState.index+1} of ${questions.length}`;
  $("quizProgressText").textContent=`${Math.round((quizState.index+1)/questions.length*100)}% viewed`;
  $("quizProgressBar").style.width=((quizState.index+1)/questions.length*100)+"%";
  $("questionCategory").textContent=quizState.career.toUpperCase();
  $("questionText").textContent=q[0];
  $("answerOptions").innerHTML=q[1].map((a,i)=>`<label class="answer-option"><input type="radio" name="quizAnswer" value="${i}" ${quizState.answers[quizState.index]===i?"checked":""}><span>${escapeHTML(a)}</span></label>`).join("");
  $("prevQuestion").disabled=quizState.index===0;
  $("prevQuestion").style.opacity=quizState.index===0?".45":"1";
  $("nextQuestion").classList.toggle("hidden",quizState.index===questions.length-1);
  $("submitQuiz").classList.toggle("hidden",quizState.index!==questions.length-1);
}
$("startQuiz").addEventListener("click",()=>{
  const career=$("quizCareer").value;
  if(!career){$("quizCareer").focus();return;}
  quizState={career,index:0,answers:Array(10).fill(null)};
  $("quizResult").classList.add("hidden");
  $("quizArea").classList.remove("hidden");
  renderQuestion();
});
$("answerOptions").addEventListener("change",e=>{
  if(e.target.name==="quizAnswer")quizState.answers[quizState.index]=Number(e.target.value);
});
$("prevQuestion").addEventListener("click",()=>{if(quizState.index>0){quizState.index--;renderQuestion();}});
$("nextQuestion").addEventListener("click",()=>{if(quizState.index<9){quizState.index++;renderQuestion();}});
$("submitQuiz").addEventListener("click",()=>{
  const questions=quizBanks[quizState.career];
  const unanswered=quizState.answers.filter(a=>a===null).length;
  if(unanswered){$("quizResult").classList.remove("hidden");$("quizResult").innerHTML=`<h3>Almost there!</h3><p>Please answer all ${unanswered} remaining question(s) before submitting.</p>`;return;}
  const score=questions.reduce((sum,q,i)=>sum+(quizState.answers[i]===q[2]?1:0),0);
  const message=score>=8?"Strong foundation. Keep applying your knowledge in projects.":score>=5?"Good effort. Review the topics you missed and practise again.":"A starting point for growth. Revisit the fundamentals and try again.";
  $("quizArea").classList.add("hidden");
  $("quizResult").classList.remove("hidden");
  $("quizResult").innerHTML=`<div class="eyebrow">QUIZ COMPLETED · ${escapeHTML(quizState.career)}</div><div class="score">${score}/10</div><h3>${score*10}% score</h3><p>${message}</p><button class="btn btn-primary" id="retakeQuiz">Retake quiz ↻</button>`;
  $("retakeQuiz").addEventListener("click",()=>{$("startQuiz").click();});
});
$("downloadReport").addEventListener("click",()=>{
  if(!latestReport)return;
  const r=latestReport;
  const content=`SKILLGAP | CAREER SKILL ANALYZER\nName: ${r.name}\nCareer: ${r.career}\nDate: ${r.date}\nSkill coverage: ${r.percent}%\n\nSELECTED SKILLS\n${r.selected.map(s=>"• "+s).join("\n")||"None"}\n\nSKILLS TO DEVELOP\n${r.missing.map(s=>"• "+s).join("\n")||"All checklist skills selected"}\n\nSUGGESTED SIX-WEEK ROADMAP\nWeeks 1–2: Build foundations in your priority skills.\nWeeks 3–4: Practise with exercises and small tasks.\nWeeks 5–6: Build a project and review your progress.\n\nDisclaimer: This student project checklist does not measure professional proficiency or guarantee job readiness.`;
  const blob=new Blob([content],{type:"text/plain;charset=utf-8"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="SkillGap-Report.txt";a.click();URL.revokeObjectURL(url);
});
function renderResources(){
  $("resourceGrid").innerHTML=resources.map(r=>`<article class="resource-card"><div class="resource-logo">${r[4]}</div><h3>${r[0]}</h3><p>${r[1]} ${r[2]}</p><a href="${r[3]}" target="_blank" rel="noopener noreferrer">Explore resource ↗</a></article>`).join("");
}
document.addEventListener("click",e=>{
  const link=e.target.closest("[data-view]");
  if(link){e.preventDefault();showView(link.dataset.view);history.replaceState(null,"","#"+link.dataset.view);}
});
$("menuToggle").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
window.addEventListener("hashchange",()=>showView(location.hash.slice(1)||"dashboard"));
populateCareerSelects();
renderResources();
showView(location.hash.slice(1)||"dashboard");
