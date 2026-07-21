// script.js

// ---------- DATA / KNOWLEDGE BASE ----------
const careerKnowledge = [
  {
    keywords: ['cv', 'resume', 'curriculum vitae', 'write cv', 'cv tips', 'resume tips'],
    reply: `📄 <strong>CV essentials</strong> — every CV should include:<br>
    • <strong>Personal Details</strong> (name, contact, LinkedIn)<br>
    • <strong>Education</strong> (degrees, institutions, years)<br>
    • <strong>Skills</strong> (hard & soft skills)<br>
    • <strong>Experience</strong> (jobs, internships, projects)<br>
    • <strong>References</strong> (or 'available on request')<br><br>
    ✨ <em>Keep it concise (1–2 pages). Use bullet points and action verbs.</em>`
  },
  {
    keywords: ['soft skills', 'hard skills', 'skills in cv', 'skill list'],
    reply: `💡 <strong>Soft skills</strong>: communication, teamwork, problem-solving, adaptability, emotional intelligence.<br><br>
    🔧 <strong>Hard skills</strong>: programming, data analysis, foreign languages, project management, design tools.<br><br>
    <em>Tailor your skills to the job description.</em>`
  },
  {
    keywords: ['achievements', 'achievement', 'write achievements', 'accomplishment'],
    reply: `🏆 <strong>Writing achievements</strong> — use the STAR method:<br>
    <strong>S</strong>ituation · <strong>T</strong>ask · <strong>A</strong>ction · <strong>R</strong>esult<br><br>
    Example: <em>"Increased sales by 15% within 6 months by implementing a new CRM strategy."</em>`
  },
  {
    keywords: ['interview', 'prepare for interview', 'interview tips', 'tell me about yourself', 'interview questions', 'interview preparation'],
    reply: `🎤 <strong>Interview preparation</strong>:<br>
    1. Research the company & role.<br>
    2. Practice common questions (e.g., "Tell me about yourself").<br>
    3. Prepare <strong>STAR</strong> stories for behavioural questions.<br>
    4. Prepare questions to ask the interviewer.<br>
    5. Dress professionally and test your tech (for virtual).`
  },
  {
    keywords: ['failed interview', 'rejected', 'interview failed', 'i failed', 'bombed interview'],
    reply: `😔 <strong>Every successful professional has faced rejection.</strong><br><br>
    🔁 <strong>What to do:</strong><br>
    • Ask for feedback (if possible).<br>
    • Reflect on what went well and what to improve.<br>
    • Practice more — mock interviews help.<br>
    • Keep applying. The right opportunity is ahead.<br><br>
    ✨ <em>You've got this. Rejection is redirection.</em>`
  },
  {
    keywords: ['linkedin', 'improve linkedin', 'linkedin profile', 'linkedin tips', 'optimize linkedin'],
    reply: `🌐 <strong>LinkedIn optimisation</strong>:<br>
    • <strong>Professional photo</strong> — clear, approachable.<br>
    • <strong>Headline</strong> — go beyond job title.<br>
    • <strong>About section</strong> — tell your story, highlight value.<br>
    • <strong>Experience</strong> — use bullets, quantify results.<br>
    • <strong>Skills & endorsements</strong> — add relevant skills.<br>
    • <strong>Recommendations</strong> — ask colleagues.<br>
    • <strong>Engage</strong> — share content, comment, connect.`
  },
  {
    keywords: ['which career', 'career suits me', 'what career', 'career path', 'choose career', 'career advice'],
    reply: `🧭 <strong>Finding your career path</strong>:<br>
    • <strong>Self-assessment</strong>: What are your strengths, interests, and values?<br>
    • <strong>Explore</strong>: Research roles, watch day-in-the-life videos.<br>
    • <strong>Experiment</strong>: Internships, volunteering, side projects.<br>
    • <strong>Network</strong>: Talk to people in fields you're curious about.`
  },
  {
    keywords: ['software developer', 'web developer', 'become a developer', 'how to become', 'programming career'],
    reply: `💻 <strong>To become a Web Developer</strong>, learn:<br>
    • <strong>HTML</strong> · <strong>CSS</strong> · <strong>JavaScript</strong><br>
    • <strong>React</strong> (or Angular/Vue) · <strong>Git</strong> · <strong>Node.js</strong><br>
    • Databases (SQL, MongoDB) · <strong>APIs</strong><br><br>
    📚 <strong>Resources:</strong> freeCodeCamp, The Odin Project, MDN, Coursera.`
  },
  {
    keywords: ['what skills should i learn', 'skill recommendations', 'learn skills', 'skill for career'],
    reply: `📈 <strong>In-demand skills (2026)</strong>:<br>
    • <strong>AI & Machine Learning</strong> · <strong>Data Science</strong><br>
    • <strong>Cloud Computing</strong> (AWS, Azure, GCP)<br>
    • <strong>Cybersecurity</strong> · <strong>Digital Marketing</strong><br>
    • <strong>Project Management</strong> · <strong>UX/UI Design</strong><br>
    • <strong>Communication & Leadership</strong>`
  },
  {
    keywords: ['internship', 'internships', 'how do internships work', 'intern', 'learnership', 'learnerships'],
    reply: `🎯 <strong>Internships & Learnerships</strong> — bridge between study and work:<br>
    • <strong>Types</strong>: paid / unpaid, part-time / full-time, summer / semester.<br>
    • <strong>How to find</strong>: LinkedIn, Indeed, company websites, university career centers.<br>
    • <strong>Benefits</strong>: experience, networking, resume building, sometimes a job offer.<br>
    • <strong>Apply early</strong> and tailor your CV/cover letter.`
  },
  {
    keywords: ['learn java', 'java resources', 'where to learn', 'free resources', 'learn python', 'learn javascript', 'learning resources'],
    reply: `📚 <strong>Free learning resources</strong>:<br>
    • <strong>freeCodeCamp</strong> — interactive coding<br>
    • <strong>W3Schools</strong> — web development basics<br>
    • <strong>MDN Web Docs</strong> — comprehensive web docs<br>
    • <strong>Coursera</strong> (audit for free)<br>
    • <strong>YouTube</strong> — countless tutorials<br>
    • <strong>GitHub</strong> — explore open source`
  },
  {
    keywords: ['giving up', 'feel like giving up', 'motivation', 'encourage', 'discouraged', 'hopeless'],
    reply: `🌟 <strong>You are not alone.</strong> Every professional has faced setbacks.<br><br>
    💪 <strong>Keep going.</strong> Rejection is not a reflection of your worth.<br>
    • Learn from every experience.<br>
    • Celebrate small wins.<br>
    • Surround yourself with supportive people.<br>
    • Take breaks, but never quit on yourself.<br><br>
    <em>“Success is not final, failure is not fatal: it is the courage to continue that counts.”</em>`
  },
  {
    keywords: ['workplace professionalism', 'professionalism', 'office etiquette', 'workplace tips'],
    reply: `🏢 <strong>Workplace professionalism</strong>:<br>
    • <strong>Communication</strong> — clear, respectful, timely.<br>
    • <strong>Reliability</strong> — meet deadlines, be punctual.<br>
    • <strong>Teamwork</strong> — collaborate, share credit, help others.<br>
    • <strong>Adaptability</strong> — embrace change and feedback.<br>
    • <strong>Integrity</strong> — be honest and accountable.`
  },
  {
    keywords: ['email writing', 'professional email', 'write email', 'email etiquette'],
    reply: `✉️ <strong>Professional email writing</strong>:<br>
    • <strong>Subject line</strong> — clear and concise.<br>
    • <strong>Salutation</strong> — use the recipient's name.<br>
    • <strong>Body</strong> — be direct, polite, and proofread.<br>
    • <strong>Closing</strong> — "Best regards," "Sincerely," etc.<br>
    • <strong>Signature</strong> — include your name, title, and contact.`
  },
  {
    keywords: ['time management', 'manage time', 'productivity'],
    reply: `⏳ <strong>Time management tips</strong>:<br>
    • <strong>Prioritize</strong> — use the Eisenhower Matrix (urgent/important).<br>
    • <strong>Pomodoro</strong> — 25 min work, 5 min break.<br>
    • <strong>Set SMART goals</strong> — Specific, Measurable, Achievable, Relevant, Time-bound.<br>
    • <strong>Limit distractions</strong> — turn off notifications.`
  },
  {
    keywords: ['communication skills', 'improve communication'],
    reply: `🗣️ <strong>Communication skills</strong>:<br>
    • <strong>Active listening</strong> — focus on the speaker.<br>
    • <strong>Clarity</strong> — be concise and structured.<br>
    • <strong>Empathy</strong> — understand others' perspectives.<br>
    • <strong>Feedback</strong> — give and receive constructively.<br>
    • <strong>Public speaking</strong> — practice and prepare.`
  }
];

// fallback replies
const fallbackReplies = [
  "🤔 That's a great question! Could you tell me more about your situation? I'm here to help.",
  "🧠 I want to give you the best advice. Can you be more specific? (e.g., CV, interview, career path)",
  "📌 Every career journey is unique. What aspect are you most curious about?",
  "💬 I'm your career compass. Try asking about CVs, interviews, LinkedIn, or skills.",
  "🌟 I believe in you. Let's break down your question — what's the core challenge?",
  "🔍 I have lots of advice! Ask me about 'CV tips', 'interview prep', or 'LinkedIn optimisation'."
];

// ---------- UTILITY ----------
function getCareerReply(userMessage) {
  const lower = userMessage.toLowerCase();
  let bestMatch = null;
  let highestScore = 0;

  for (let entry of careerKnowledge) {
    let score = 0;
    for (let kw of entry.keywords) {
      if (lower.includes(kw)) score += 1;
    }
    if (score > 0 && score > highestScore) {
      highestScore = score;
      bestMatch = entry;
    }
  }

  // special: if user asks "ask me an interview question"
  if (lower.includes('ask me') && (lower.includes('interview') || lower.includes('question'))) {
    return `🎤 <strong>Interview question:</strong> "Tell me about yourself."<br><br>
    <em>Take a moment to structure your answer: who you are, what you've done, and what you're looking for.</em><br>
    After you answer, I'll give you feedback! (Just type your answer.)`;
  }

  if (bestMatch) return bestMatch.reply;
  return fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
}

// ---------- LOCALSTORAGE HELPERS ----------
function getUsers() {
  return JSON.parse(localStorage.getItem('careerUsers')) || {};
}

function saveUsers(users) {
  localStorage.setItem('careerUsers', JSON.stringify(users));
}

function getChatHistory(email) {
  const key = `chat_${email}`;
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveChatHistory(email, messages) {
  const key = `chat_${email}`;
  localStorage.setItem(key, JSON.stringify(messages));
}

// ---------- AUTH STATE ----------
let currentUser = null; // { name, email }

// DOM refs
const authContainer = document.getElementById('authContainer');
const chatApp = document.getElementById('chatApp');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const regName = document.getElementById('regName');
const regEmail = document.getElementById('regEmail');
const regPassword = document.getElementById('regPassword');
const logoutBtn = document.getElementById('logoutBtn');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');
const userGreeting = document.getElementById('userGreeting');
const suggestionContainer = document.getElementById('suggestionContainer');

// ---------- UI HELPERS ----------
function addMessage(text, sender, save = true) {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  div.innerHTML = `${text} <span class="time">${timeStr}</span>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  if (save && currentUser) {
    const history = getChatHistory(currentUser.email);
    history.push({ sender, text, time: timeStr });
    saveChatHistory(currentUser.email, history);
  }
}

function setTyping(visible) {
  typingIndicator.style.display = visible ? 'flex' : 'none';
  if (visible) chatMessages.scrollTop = chatMessages.scrollHeight;
}

function loadChatHistory() {
  chatMessages.innerHTML = '';
  if (!currentUser) return;
  const history = getChatHistory(currentUser.email);
  if (history.length === 0) {
    // welcome message
    const name = currentUser.name.split(' ')[0];
    const welcome = `Hello ${name} 👋<br><br>I'm <strong>Career Compass AI</strong>.<br>How can I help you today?`;
    addMessage(welcome, 'bot', false);
    // save welcome
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const history2 = getChatHistory(currentUser.email);
    history2.push({ sender: 'bot', text: welcome, time: timeStr });
    saveChatHistory(currentUser.email, history2);
    return;
  }
  history.forEach(msg => {
    const div = document.createElement('div');
    div.className = `message ${msg.sender}`;
    div.innerHTML = `${msg.text} <span class="time">${msg.time}</span>`;
    chatMessages.appendChild(div);
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ---------- BOT RESPONSE (with typing) ----------
function processUserMessage(userText) {
  if (!userText.trim() || !currentUser) return;
  addMessage(userText, 'user');
  chatInput.value = '';

  setTyping(true);
  const delay = 600 + Math.random() * 700;
  setTimeout(() => {
    setTyping(false);
    const reply = getCareerReply(userText);
    addMessage(reply, 'bot');
  }, delay);
}

// ---------- AUTH HANDLERS ----------
function switchToRegister() {
  loginForm.style.display = 'none';
  registerForm.style.display = 'flex';
}

function switchToLogin() {
  registerForm.style.display = 'none';
  loginForm.style.display = 'flex';
}

function handleLogin(e) {
  e.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value.trim();
  if (!email || !password) return alert('Please fill in all fields.');

  const users = getUsers();
  if (!users[email] || users[email].password !== password) {
    return alert('Invalid email or password.');
  }

  currentUser = { name: users[email].name, email };
  userGreeting.textContent = `Welcome, ${currentUser.name.split(' ')[0]}`;
  authContainer.style.display = 'none';
  chatApp.style.display = 'block';
  loadChatHistory();
  loginForm.reset();
}

function handleRegister(e) {
  e.preventDefault();
  const name = regName.value.trim();
  const email = regEmail.value.trim();
  const password = regPassword.value.trim();
  if (!name || !email || password.length < 4) {
    return alert('Please fill all fields. Password must be at least 4 characters.');
  }

  const users = getUsers();
  if (users[email]) return alert('Email already registered. Please log in.');

  users[email] = { name, password };
  saveUsers(users);

  // auto-login
  currentUser = { name, email };
  userGreeting.textContent = `Welcome, ${name.split(' ')[0]}`;
  authContainer.style.display = 'none';
  chatApp.style.display = 'block';
  loadChatHistory();
  registerForm.reset();
}

function handleLogout() {
  if (currentUser) {
    // save current chat
    // already saved on each message
  }
  currentUser = null;
  chatApp.style.display = 'none';
  authContainer.style.display = 'flex';
  loginForm.style.display = 'flex';
  registerForm.style.display = 'none';
  chatMessages.innerHTML = '';
}

// ---------- EVENT LISTENERS ----------
showRegister.addEventListener('click', switchToRegister);
showLogin.addEventListener('click', switchToLogin);
loginForm.addEventListener('submit', handleLogin);
registerForm.addEventListener('submit', handleRegister);
logoutBtn.addEventListener('click', handleLogout);

sendBtn.addEventListener('click', () => {
  const text = chatInput.value.trim();
  if (text) processUserMessage(text);
});

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (text) processUserMessage(text);
  }
});

// Suggestion buttons
suggestionContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.suggestion-btn');
  if (!btn) return;
  const question = btn.dataset.question;
  if (question) processUserMessage(question);
});

// focus input
document.addEventListener('click', () => chatInput.focus());

// ---------- INIT ----------
// Check if user is already logged in? No, start with auth.
authContainer.style.display = 'flex';
chatApp.style.display = 'none';
loginForm.style.display = 'flex';
registerForm.style.display = 'none';