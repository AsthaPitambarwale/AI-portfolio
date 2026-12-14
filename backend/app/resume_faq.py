"""
Large question-and-answer knowledge base for the portfolio chatbot.

Each entry = (list of ways a visitor might ask, the answer[, optional key used by intent routing]). The question variants are indexed too, so the
keyword retriever finds the right entry even when a visitor words things differently.

Add more at the bottom of FAQ and restart the backend - no other change needed.
RULE: only write facts that are true. For anything unknown use the NOT_IN_RESUME wording.
"""

EMAIL = "asthapitambarwale21@gmail.com"
GITHUB = "https://github.com/AsthaPitambarwale"
LINKEDIN = "https://www.linkedin.com/in/astha-pitambarwale-a32028316/"
# The ONE sentence used everywhere when something is not in the data (prompt, retrieval gate, error fallback).
UNIVERSAL_FALLBACK = f"I don't have that information in Astha's portfolio. For more details, please contact her by email at {EMAIL}."
NOT_IN_RESUME = UNIVERSAL_FALLBACK
PRIVATE_NOTE = (
    "I only share the professional information Astha has published on her portfolio, so I can't help with personal "
    f"or family details. For anything else, please contact her by email at {EMAIL}."
)

FAQ = [
# ---------------------------------------------------------------- WHO IS ASTHA
(["who is astha", "tell me about astha", "introduce yourself", "about her", "who is she", "summary of profile",
  "who is the candidate", "tell me about the candidate", "describe the person", "about the applicant", "who is this developer",
  "tell me about this girl", "who is the person behind this portfolio", "profile overview"],
 "Astha Pitambarwale is an aspiring AI/ML and Generative AI developer and an experienced Full Stack developer. She is learning AI and Machine Learning at C-DAC and has built many web applications with React, Node.js, Django, PHP/Laravel and Flask, including AI-powered apps that use LLMs."),
(["what does astha do", "what is her job", "current occupation", "what is she doing now", "current status"],
 "Astha is currently training in AI and Machine Learning at C-DAC while building projects. Her earlier work was as a Web Development Intern at Vaults of Code, plus many full stack and frontend projects."),
(["what is her main focus", "what role is she looking for", "what kind of job", "career goal", "what does she want to become", "future plans", "where does she see herself"],
 "Her main focus is becoming an AI / ML and Generative AI developer, with Full Stack development as her second strength. She wants to build intelligent products end to end: train or integrate a model, then ship it as a complete web application."),
(["why ai ml", "why did she choose ai", "motivation for ai", "why machine learning", "what inspires her"],
 "Astha is passionate about solving real-world problems with machine learning and LLMs. Her full stack background means she can turn models into usable products, which is why she moved into AI/ML through the C-DAC program."),
(["is she a full stack developer", "full stack experience", "can she build complete web apps", "end to end development"],
 "Yes. Astha builds complete web apps: React frontends with Node.js/Express, Django, Laravel/PHP or Flask backends, and MySQL, MongoDB or SQLite databases. Examples include Doodle Delight (stationery e-commerce), Online Training Platform (LearnHub), Spiceroots restaurant site and Astha's Cakes."),
(["is she a fresher", "how much experience does she have", "years of experience", "experience level", "is she experienced"],
 "Astha is early in her career. She completed a web development internship at Vaults of Code, has built 20+ projects, and is now training in AI/ML at C-DAC. Exact years of experience aren't stated in her portfolio."),
(["what makes her different", "why hire her", "why should we hire astha", "unique strengths", "usp", "what can she bring to a team", "why choose astha"],
 "Astha combines AI/ML learning (machine learning, deep learning, NLP, GenAI/RAG) with real full stack delivery experience, so she can take an idea from a trained model to a deployed product. She is a quick learner with strong problem-solving, communication and team-collaboration skills, and she has 20+ shipped projects and several certifications."),

# ---------------------------------------------------------------- CONTACT / PERSONAL
(["how to contact astha", "email address", "what is her email", "how can i reach her", "get in touch", "contact details", "mail id"],
 f"You can email Astha at {EMAIL}. You can also use the Contact form on this portfolio, which opens your mail app, or connect on LinkedIn: {LINKEDIN}"),
(["phone number", "mobile number", "can i call her", "contact number", "whatsapp"],
 "Her phone number is shown in the 'About' section of the portfolio (click the 'Show info' button). For a first message, email is the easiest way: " + EMAIL),
(["linkedin", "linkedin profile", "linkedin link"],
 f"Astha's LinkedIn profile: {LINKEDIN}"),
(["github", "github profile", "github link", "source code", "where is her code", "github username"],
 f"Astha's GitHub is {GITHUB} (username AsthaPitambarwale). Most project code links are on each project card in the portfolio."),
(["instagram", "social media", "social links", "youtube"],
 "Astha is on Instagram as pitamberwale.astha, on LinkedIn and on GitHub. All social links are in the portfolio header and footer."),
(["where does she live", "location", "where is she from", "city", "which state", "place"],
 "Her portfolio lists her place as Ahmednagar, Maharashtra, India."),
(["will she relocate", "open to relocation", "remote work", "work from home", "work from office", "hybrid", "willing to relocate"],
 NOT_IN_RESUME),
(["notice period", "joining date", "when can she join", "availability", "is she available", "available for hire", "open to work", "open for opportunities"],
 f"Astha is open to AI / ML and GenAI opportunities (and Full Stack roles). A specific joining date or notice period isn't listed, so please email her at {EMAIL}."),
(["salary expectation", "expected salary", "ctc", "compensation", "how much does she charge", "rates", "hourly rate", "pay"],
 NOT_IN_RESUME),
(["download resume", "resume", "cv", "download cv", "can i get her resume", "where is her resume"],
 "There is a 'Download CV' button at the top of the portfolio (Hero section). You can also email her to request it."),
(["age", "birthday", "date of birth", "how old is she"],
 "Personal details like birthday and age are in the 'About' section of the portfolio under 'Show info'."),
(["languages spoken", "which languages does she speak", "can she speak hindi", "marathi", "english", "communication languages"],
 "Astha can communicate in English, Hindi and Marathi."),
(["hobbies", "interests", "what does she do for fun", "free time", "outside work", "passions outside coding", "dancing", "music"],
 "Her hobbies are dancing, crafting, travelling, anchoring (public speaking) and listening to music."),
(["strengths", "what are her strengths", "soft skills", "personality", "good qualities", "teamwork", "communication skills"],
 "Strengths: strong problem-solving, quick learning, good communication, team collaboration and adaptability. Anchoring (public speaking) also helps her present ideas clearly."),
(["weakness", "what are her weaknesses", "areas to improve", "what is she working on improving"],
 "Her portfolio doesn't list weaknesses. What it does show is that she is actively upskilling: she is currently deepening her AI/ML, deep learning and GenAI knowledge at C-DAC."),

# ---------------------------------------------------------------- EDUCATION
(["education", "qualification", "degree", "academic background", "what did she study", "educational qualification"],
 "Astha completed a B.Tech in Computer Engineering (CGPA 8.98) at Government College of Engineering, Jalgaon, and a Diploma (89.12%) at Government Polytechnic, Ahmednagar. She is now training in AI/ML at C-DAC."),
(["btech", "b.tech", "engineering college", "which college", "university", "cgpa", "gpa", "marks", "percentage", "grades", "academic score"],
 "B.Tech (Computer Engineering) with a CGPA of 8.98 from Government College of Engineering, Jalgaon. Diploma with 89.12% from Government Polytechnic, Ahmednagar."),
(["diploma", "polytechnic", "diploma percentage", "diploma college"],
 "She completed a Diploma with 89.12% from Government Polytechnic, Ahmednagar."),
(["which branch", "stream", "specialization", "branch of engineering", "computer engineering"],
 "Her academic background is in Computer Engineering."),
(["graduation year", "year of passing", "when did she graduate", "batch"],
 NOT_IN_RESUME),

# ---------------------------------------------------------------- C-DAC
(["cdac", "c-dac", "what is cdac", "what course is she doing", "ai ml course", "current course", "what is she learning", "currently learning", "training program", "ai course"],
 "Astha is currently learning Artificial Intelligence and Machine Learning at C-DAC (Centre for Development of Advanced Computing). The modules cover Python and data science, machine learning, deep learning, NLP and transformers, Generative AI with RAG, and MLOps/deployment."),
(["cdac modules", "course syllabus", "what topics are covered in cdac", "curriculum", "what does the ai ml course include", "subjects in cdac"],
 "C-DAC AI/ML modules she is learning: 1) Python and Data Science (NumPy, Pandas, Matplotlib, statistics), 2) Machine Learning (regression, classification, clustering, scikit-learn), 3) Deep Learning (neural networks, CNN, TensorFlow, PyTorch), 4) NLP and Transformers (tokenization, embeddings, attention, Hugging Face), 5) Generative AI and RAG (LLMs, prompt engineering, vector databases, LangChain), 6) MLOps and deployment (FastAPI, Docker, Git)."),
(["what is cdac full form", "full form of cdac", "what does c-dac stand for"],
 "C-DAC stands for Centre for Development of Advanced Computing, an Indian government research and training organisation."),
(["is she still studying", "is the course complete", "course status", "cdac completion", "when will cdac finish"],
 "Her portfolio marks the C-DAC AI/ML program as 'currently learning'. A completion date isn't listed."),
(["data science skills", "does she know data science", "python for data science", "numpy pandas matplotlib", "data analysis", "eda", "exploratory data analysis"],
 "Yes. As part of her AI/ML training she works with Python, NumPy, Pandas and Matplotlib for data cleaning, exploratory data analysis, visualisation and statistics before building models."),
(["machine learning skills", "does she know machine learning", "ml algorithms", "which ml algorithms", "supervised learning", "scikit-learn"],
 "She is learning supervised and unsupervised machine learning with scikit-learn: regression (linear, logistic, polynomial, ridge, lasso), classification (decision trees, random forest, SVM, KNN), clustering (K-Means, hierarchical, DBSCAN), ensemble methods (bagging, boosting, AdaBoost), PCA/t-SNE for dimensionality reduction, and model evaluation (accuracy, precision, recall, F1-score)."),
(["deep learning skills", "does she know deep learning", "neural networks", "cnn", "tensorflow", "pytorch", "ann"],
 "She is learning deep learning: ANNs, CNNs for images and RNN-style models for sequences, using TensorFlow/Keras and PyTorch."),
(["nlp skills", "does she know nlp", "natural language processing", "transformers", "hugging face", "text processing"],
 "She is learning NLP: tokenization, embeddings, attention and transformer models, using Hugging Face tools."),
(["generative ai skills", "genai experience", "does she know llm", "llm experience", "rag experience", "langchain", "prompt engineering", "vector database"],
 "Yes. Astha works with LLMs through OpenAI/OpenRouter APIs, prompt engineering and Retrieval Augmented Generation (RAG) with embeddings and vector search. Real examples: AI-CSV Importer, AI Article Processing System, Real Estate AI Chatbot, and the RAG assistant you are talking to now."),
(["mlops", "model deployment", "can she deploy models", "fastapi", "docker for ml", "serving ml models"],
 "MLOps is part of her C-DAC curriculum: packaging models as APIs with FastAPI, containerising with Docker, and versioning with Git. This portfolio's chatbot backend itself is a FastAPI service."),
(["computer vision", "opencv", "image processing", "does she know cv"],
 "Computer vision is part of her deep learning learning path (CNNs, with OpenCV as a tool in her skills list)."),

# ---------------------------------------------------------------- AI/ML PROJECTS
(["ai projects", "ml projects", "machine learning projects", "ai ml projects", "which ai projects has she built", "show ai work", "genai projects", "data science projects"],
 "In her AI/ML projects section: Music Clustering (machine learning) and Adverse Outcome Hospital (data analysis). She has also built AI-powered full stack apps: AI-CSV Importer, AI Article Processing System and Real Estate AI Chatbot, plus this RAG portfolio assistant."),
(["music clustering", "music clustering project", "clustering project", "unsupervised project", "k means project"],
 "Music Clustering is one of Astha's machine learning projects: an unsupervised learning project that groups music tracks into clusters. You can find its code via the project card in the AI/ML filter of the Projects section. Detailed methodology isn't written in her portfolio."),
(["adverse outcome hospital", "hospital project", "adverse outcome", "healthcare project", "data analysis project", "medical data", "hospital data analysis"],
 "Adverse Outcome Hospital is a data analysis project on adverse outcomes in hospital data, in her AI/ML projects section. More detail is available in the project's GitHub repository."),
(["ai csv importer", "csv importer", "ai powered csv importer", "csv project"],
 "AI-powered CSV Importer is a full stack app built with React, TypeScript, Node.js and Express that uses OpenRouter LLMs to understand and import CSV data. Live demo: https://ai-powered-csv-importer-beta.vercel.app/ and code: https://github.com/AsthaPitambarwale/AI-powered-CSV-Importer"),
(["ai article processing system", "article processing", "laravel project", "ai enhanced article processing"],
 "AI Article Processing System: a full stack system where pending articles are processed automatically using an LLM. Backend with Laravel and Node.js, frontend in React. Code: https://github.com/AsthaPitambarwale/AI-Enhanced-Article-Processing-System"),
(["real estate chatbot", "real estate ai chatbot", "openai project", "django chatbot", "chatbot project"],
 "Real Estate AI Chatbot: a Django + React app (with Tailwind and Chart.js) that uses the OpenAI API to analyse real-estate datasets, generate summaries, compare areas and visualise trends. Live: https://realestate-chatbot-sigma.vercel.app/"),
(["portfolio chatbot", "how does this chatbot work", "how was this assistant built", "rag chatbot", "this chatbot", "ai assistant", "how do you work", "what model do you use", "are you chatgpt"],
 "I'm a Retrieval Augmented Generation (RAG) assistant built by Astha with FastAPI and SQLAlchemy. For each question I retrieve the most relevant facts from her resume and projects, then an LLM (via OpenRouter) writes a short answer grounded only in them."),

# ---------------------------------------------------------------- FULL STACK PROJECTS
(["all projects", "list of projects", "what projects has she built", "portfolio projects", "project list", "how many projects", "number of projects"],
 "Astha has built 20+ projects. AI/ML: Music Clustering, Adverse Outcome Hospital. Full stack: AI-CSV Importer, AI Article Processing, Real Estate AI Chatbot, Spiceroots Restaurant, Doodle Delight, Online Training Platform (LearnHub), Astha's Cakes, Grocery Store Website, Lost and Found Portal. Backend: Ticket Booking Backend. Frontend: EMI Calculator, CampusFunda redesign, Cancer Donation Dashboard, Funngro B2B Teen Pages, Therapy Practice Website, Kilangi Jewellery, BudgetBuddy, NGO Charity Website, Vishal Bharti School Website, Fitness Gym Website and Pizza Restaurant Website."),
(["full stack projects", "which full stack projects", "best full stack project", "mern project", "web apps built"],
 "Full stack projects: Spiceroots Restaurant (React, Node, Express, MongoDB, TypeScript), Doodle Delight stationery store (React, Firebase, Node, Express, MongoDB), Online Training Platform / LearnHub (React, TypeScript, Node, Express, SQLite), Astha's Cakes (HTML/CSS/JS, PHP, MySQL), Grocery Store Website (HTML/CSS/JS, MySQL) and Lost and Found Portal (Flask, Python)."),
(["frontend projects", "ui projects", "react projects", "website projects", "which frontend projects"],
 "Frontend projects: EMI Calculator (Next.js), CampusFunda redesign, Cancer Donation Dashboard (React, Chart.js), Funngro B2B Teen Pages, Therapy Practice Website, Kilangi Jewellery homepage, BudgetBuddy (React, Tailwind), NGO Charity Website, Vishal Bharti School Website, Fitness Gym Website and Pizza Restaurant Website."),
(["backend projects", "api projects", "backend experience", "rest api experience", "ticket booking"],
 "Ticket Booking Backend: secure REST APIs built with Node.js, Express and MongoDB, with authentication and booking logic for ticket management. Live API: https://ticket-booking-backend-ow9x.onrender.com"),
(["doodle delight", "stationery store", "e commerce project", "ecommerce", "online shop", "wholesale"],
 "Doodle Delight is a smart stationery e-commerce platform with retail and wholesale shopping, built with React, TypeScript, Tailwind CSS, Firebase, Node.js, Express and MongoDB. Live: https://doodle-delight-india-s-best-statine.vercel.app/"),
(["learnhub", "online training platform", "learning platform", "education platform", "lms"],
 "Online Training Platform (LearnHub) is a digital learning platform built with React, TypeScript, Tailwind CSS, Node.js, Express and better-sqlite3. Live: https://online-training-learn-hub.vercel.app/"),
(["spiceroots", "restaurant website", "restaurant project"],
 "Spiceroots Restaurant is a full stack restaurant website built with React, TypeScript, Tailwind CSS, Node.js, Express and MongoDB. Live: https://spiceroots-resturant.vercel.app/"),
(["astha's cakes", "cake website", "bakery project", "php project", "mysql project"],
 "Astha's Cakes is a cake shop website built with HTML, CSS, JavaScript, PHP and MySQL. Live: https://astha-s-cakkes.vercel.app/"),
(["emi calculator", "calculator project", "next js project", "nextjs"],
 "EMI Calculator is a frontend app built with Next.js, TypeScript, Tailwind CSS and React. Live: https://emi-calculator-pro-tawny.vercel.app/"),
(["budgetbuddy", "budget tracker", "expense tracker", "finance app"],
 "BudgetBuddy is a React and Tailwind CSS budget tracker (uses local storage) that helps users track expenses and manage finances visually. Live: https://budget-tracker-landing-orcin.vercel.app/"),
(["cancer donation dashboard", "dashboard project", "chart js project", "donation dashboard", "data visualization project"],
 "Cancer Donation Dashboard is a React dashboard using Tailwind CSS and Chart.js to visualise donation data. Live: https://cancer-donation-dashboard.vercel.app/"),
(["campusfunda", "redesign project", "bootstrap project"],
 "CampusFunda Redesign is a frontend redesign built with HTML, CSS and Bootstrap. Live: https://asthapitambarwale.github.io/campusfunda-2.0/"),
(["funngro", "b2b teen pages", "typescript landing page"],
 "Funngro B2B Teen Pages is a frontend project built with TypeScript and Tailwind CSS. Live: https://funngro-b2-b-teen-pages.vercel.app/"),
(["therapy website", "therapy practice", "grow my therapy", "netlify project"],
 "Therapy Practice Website is a frontend site built with Next.js, React and CSS. Live: https://elegant-capybara-7c06f7.netlify.app/"),
(["kilangi jewellery", "jewellery website", "jewelry"],
 "Kilangi Jewellery Homepage is a frontend project in HTML, CSS and JavaScript. Live: http://kilangi-jewellery.vercel.app"),
(["grocery store", "fmgs", "grocery website"],
 "Grocery Store Website is built with HTML, CSS, JavaScript and MySQL. Live: https://asthapitambarwale.github.io/FMGS-grocery-store/"),
(["ngo website", "charity website", "leelashankar foundation", "non profit website"],
 "NGO Charity Website (Leelashankar Foundation) is built with HTML, CSS and JavaScript and deployed on Vercel. Live: https://leelashankarfoundationorg.vercel.app/"),
(["lost and found", "flask project", "lost found portal", "python web app"],
 "Lost and Found Portal is a web application built with Flask and Python plus HTML, CSS and JavaScript. Code: https://github.com/AsthaPitambarwale/Lost-FoundApplication"),
(["school website", "vishal bharti", "school project"],
 "Vishal Bharti School Website is an HTML/CSS website. Live: https://vishal-bharti-ac-in.vercel.app/"),
(["gym website", "fitness website", "ashfitness"],
 "Fitness Gym Website (AshFitness) is built with HTML, CSS and JavaScript. Live: https://asthapitambarwale.github.io/AshFitness/"),
(["pizza website", "foodyhills", "food website"],
 "Pizza Restaurant Website (FoodyHILLS) is built with HTML, CSS and JavaScript. Live: https://asthapitambarwale.github.io/FoodyHILLS/"),
(["realtime chat", "chat application", "real time project", "websocket", "socket io"],
 "Astha built a Realtime Chat Application with Node.js featuring real-time communication."),
(["best project", "favourite project", "most proud project", "most impressive project", "flagship project"],
 "Good starting points: the AI/ML projects for her machine learning work, and the Real Estate AI Chatbot or AI-CSV Importer for AI-powered full stack products. Her portfolio doesn't name a single favourite."),
(["which project uses react", "projects with react"],
 "React projects include AI-CSV Importer, Spiceroots Restaurant, Doodle Delight, Online Training Platform, Real Estate AI Chatbot, Cancer Donation Dashboard, BudgetBuddy and EMI Calculator."),
(["which project uses django", "django experience", "django rest framework"],
 "Astha has used Django for the Real Estate AI Chatbot backend and lists Django and Django REST Framework in her skills (REST APIs, authentication, JWT)."),
(["which project uses mongodb", "mongodb experience"],
 "MongoDB is used in Spiceroots Restaurant, Doodle Delight and the Ticket Booking Backend."),
(["live demos", "can i see a demo", "deployed projects", "hosting", "where are projects deployed", "vercel"],
 "Most projects are deployed on Vercel, Netlify, Render or GitHub Pages. Each project card has a 'Live' button and a 'Code' button."),

# ---------------------------------------------------------------- TECH SKILLS
(["skills", "technical skills", "tech stack", "what technologies does she know", "what can she do", "skill set"],
 "AI/ML: Python, NumPy, Pandas, scikit-learn, TensorFlow, PyTorch, Keras, OpenCV, Hugging Face, LLMs, prompt engineering, RAG, LangChain, FastAPI, Jupyter. Full stack: React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap, Node.js, Express, Django (and DRF), PHP, Laravel, Flask. Databases: MySQL, SQL, MongoDB, SQLite, Firebase. Tools: Git, GitHub, Docker, VS Code. Languages: Python, JavaScript, C++."),
(["programming languages", "which languages does she code in", "python", "javascript", "c++", "java"],
 "Programming languages: Python, JavaScript (and TypeScript) and C++."),
(["frontend skills", "react skills", "does she know react", "html css", "tailwind", "ui skills", "responsive design"],
 "Frontend: React.js, Next.js, TypeScript, HTML5, CSS3, Tailwind CSS, Bootstrap and JavaScript. She builds responsive, modern and user-friendly interfaces."),
(["backend skills", "node js", "express", "php", "laravel", "api development", "authentication", "jwt"],
 "Backend: Node.js with Express, Django and Django REST Framework, PHP/Laravel and Flask. She has built REST APIs, authentication systems and JWT-based secure systems."),
(["database skills", "sql", "mysql", "nosql", "databases", "firebase", "sqlite"],
 "Databases: MySQL and SQL, MongoDB (NoSQL), SQLite and Firebase."),
(["tools", "git", "github usage", "docker", "version control", "vs code", "devops"],
 "Tools: Git and GitHub for version control and collaboration, Docker for containers, and VS Code as her editor."),
(["does she know typescript", "typescript experience"],
 "Yes. Several projects use TypeScript, including AI-CSV Importer, Spiceroots, Doodle Delight, Online Training Platform and EMI Calculator."),
(["does she know python", "python experience", "python level"],
 "Yes. Python is her main language for AI/ML (NumPy, Pandas, scikit-learn, TensorFlow/PyTorch) and for backends like Django and Flask. She also holds the 'Fundamentals of Python' certificate from Infosys."),
(["tech stack of this portfolio", "how was this portfolio built", "what is this website built with", "portfolio technology"],
 "This portfolio uses React, TypeScript, Vite, Tailwind CSS and Framer Motion on the frontend, with a FastAPI + SQLAlchemy backend for the chatbot and project admin. Projects sync from GitHub, and the animated visuals are custom SVGs inspired by her AI/ML course."),
(["rest api", "can she build apis", "api experience"],
 "Yes. She has built REST APIs with Node/Express and Django (including the Ticket Booking Backend) and serves ML-style APIs with FastAPI."),
(["cloud", "aws", "azure", "gcp", "kubernetes", "devops experience"],
 "Cloud platforms such as AWS, Azure or GCP and Kubernetes aren't listed in her portfolio. She uses Docker and deploys to Vercel, Netlify and Render."),
(["testing", "unit testing", "tdd"],
 NOT_IN_RESUME),

# ---------------------------------------------------------------- EXPERIENCE & CERTS
(["work experience", "internship", "vaults of code", "where did she work", "previous job", "professional experience", "experience"],
 "Astha worked as a Web Development Intern at Vaults of Code. She built reusable React components, improved UI responsiveness, collaborated with the team using GitHub and worked on real-world frontend features, gaining experience with version control and professional coding practices."),
(["certifications", "certificates", "what certificates does she have", "courses completed", "achievements", "awards"],
 "Certificates: Fundamentals of Python (Infosys), HTML CSS & JavaScript (Hunorho), Guide Campus Interviews (NPTEL), FullStack Development (CodeAlpha), AI Agent Architecture (IBM), FullStack Web Development (Edureka), Aptitude Test (CipherByte Technologies) and an IOT-4U Webinar certificate."),
(["ibm certificate", "ai agent architecture", "ibm"],
 "She holds an 'AI Agent Architecture' certificate from IBM."),
(["python certificate", "infosys certificate", "infosys"],
 "She holds a 'Fundamentals of Python' certificate from Infosys."),
(["full stack certificate", "edureka", "codealpha"],
 "She has full stack certificates from CodeAlpha (FullStack Development) and Edureka (FullStack Web Development)."),
(["nptel", "campus interview certificate"],
 "She completed the 'Guide Campus Interviews' course from NPTEL."),
(["hackathons", "competitions", "open source contributions", "publications", "research papers", "patents"],
 NOT_IN_RESUME),
(["leadership", "team lead", "managed a team", "mentoring"],
 "Her portfolio doesn't mention formal leadership roles. Her listed strengths include team collaboration and communication, and she does public speaking as an anchor."),

# ---------------------------------------------------------------- HIRING / MISC
(["can i hire her", "hire astha", "job offer", "recruit", "interview", "schedule a call", "hiring"],
 f"Astha is open to AI / ML, GenAI and Full Stack opportunities. To discuss a role or schedule a conversation, email her at {EMAIL} or message her on LinkedIn."),
(["freelance", "freelancing", "contract work", "can she build my website", "build an app for me", "custom project"],
 f"Her portfolio doesn't describe freelance terms, but she builds complete web applications and AI-powered tools. Reach out at {EMAIL} to discuss your project."),
(["internship opportunity", "is she looking for internship", "full time or internship", "job type"],
 "Her portfolio says she is open to AI / ML and GenAI opportunities. Whether she prefers full-time, internship or contract work isn't stated, so please email her."),
(["what is the portfolio about", "what can i find here", "sections of portfolio", "how to navigate"],
 "The portfolio has: Home, About, an AI/ML learning section (C-DAC), Skills, Projects (filter by AI/ML, Full Stack, Frontend, Backend), Certificates and Contact. There is also a dark/light mode toggle and this AI assistant."),
(["dark mode", "light mode", "theme"],
 "Use the sun/moon button in the header to switch between dark and light mode. Your choice is remembered."),
(["thank you", "thanks", "bye", "goodbye"],
 "You're welcome! If you'd like to know more about Astha's AI/ML work or full stack projects, just ask."),
(["hello", "hi", "hey", "good morning", "good evening", "greetings", "help", "what can you do", "what can i ask"],
 "Hello! I'm Astha's AI assistant. Ask me about her AI/ML learning at C-DAC, her projects, skills, education, experience, certificates, or how to contact her."),
(["joke", "tell me a joke", "weather", "news", "politics", "who is the prime minister", "write code for me"],
 "I can only help with questions about Astha's skills, projects, education and experience. " + UNIVERSAL_FALLBACK),
# ---------------------------------------------------------------- HOW IS SHE? (assessment, in her own published facts)
(["how is the candidate", "how is she", "how good is she", "is she good", "is she a good candidate", "is the candidate suitable", "should we hire her",
  "evaluate the candidate", "rate her", "your opinion of astha", "impression of the candidate", "overall assessment", "is she skilled", "is she worth hiring",
  "what is she like", "how is the person", "how is the applicant"],
 "Based on what is published in her portfolio, Astha is a motivated early-career developer. Academics: B.Tech in Computer Engineering (CGPA 8.98) and a Diploma (89.12%). "
 "Experience: a Web Development internship at Vaults of Code and 20+ projects, from full stack web apps to AI-powered apps. Learning: AI / ML at C-DAC (machine learning, deep learning, NLP, GenAI/RAG, MLOps). "
 "Credentials: 8 certificates including IBM AI Agent Architecture and Infosys Python. Listed strengths: problem-solving, quick learning, communication, teamwork and adaptability. "
 f"I can't give a personal rating; for an interview or deeper evaluation please contact her at {EMAIL}.",
 "assess"),

# ---------------------------------------------------------------- WHO AM I / RELATIONSHIPS
(["who are you", "what are you", "are you astha", "are you a bot", "are you ai", "are you human", "are you real", "who made you", "who built you", "who created you",
  "who developed you", "who trained you", "what is your name", "what is your relationship with astha", "relationship with astha", "how are you related to astha",
  "who is astha to you", "are you her friend", "who owns this portfolio"],
 "I'm the AI assistant on Astha Pitambarwale's portfolio. I'm not Astha herself. She built me (FastAPI + Retrieval Augmented Generation) to answer visitors' questions about her skills, projects, education and experience, "
 "so my relationship to her is simply that I'm her portfolio assistant. You can refer to her as 'Astha', 'she', 'the candidate' or 'the person' and I'll understand.",
 "identity"),
(["is she married", "marital status", "does she have a boyfriend", "boyfriend", "girlfriend", "husband", "wife", "dating", "is she single", "relationship status",
  "her parents", "father", "mother", "family", "siblings", "brother", "sister", "religion", "caste", "salary slip", "home address", "aadhaar", "pan card", "personal life", "private life"],
 PRIVATE_NOTE,
 "personal"),
(["how are you related to the candidate", "who recommends her", "references", "referee", "mentor", "who is her mentor", "manager", "former manager", "colleague", "who has worked with her"],
 NOT_IN_RESUME),

# ---------------------------------------------------------------- LINKS (clickable in the chat)
(["links", "give me links", "all links", "important links", "share links", "profile links", "where can i find her online", "give me the link", "send me the link", "url", "website link"],
 f"Here are Astha's main links: [GitHub]({GITHUB}) · [LinkedIn]({LINKEDIN}) · [Email {EMAIL}](mailto:{EMAIL}) · "
 "[Instagram](https://www.instagram.com/pitamberwale.astha/) · [Download CV](https://drive.google.com/file/d/1Jl3WdEbiEqgoGmdGUMoAMZrOirLkeanT/view?usp=drive_link). "
 "Ask for any project by name and I'll share its live and code links."),
(["cv link", "resume link", "download cv link", "cv download", "send cv", "give me her resume link"],
 "Here is her CV: [Download CV](https://drive.google.com/file/d/1Jl3WdEbiEqgoGmdGUMoAMZrOirLkeanT/view?usp=drive_link)"),
(["email link", "mail link", "give me her email", "write to her", "email id link"],
 f"You can write to her here: [Email {EMAIL}](mailto:{EMAIL})"),
(["github link", "give me github link", "github url", "link to her code", "her repositories"],
 f"Astha's GitHub: [github.com/AsthaPitambarwale]({GITHUB})"),
(["linkedin link", "give me linkedin link", "linkedin url", "connect on linkedin"],
 f"Astha's LinkedIn: [Open LinkedIn profile]({LINKEDIN})"),

]


# ------------------------------------------------------------------------------------------------------------
# AI / ML concepts. These make the assistant useful for "does she understand X?" and "what is X?" questions.
# They describe what Astha studies in her C-DAC AI/ML program (general textbook knowledge, not personal claims).
# ------------------------------------------------------------------------------------------------------------
CONCEPTS = {
 "Supervised learning": "learning from labelled examples (inputs with known answers) to predict outputs, e.g. regression and classification.",
 "Unsupervised learning": "finding structure in unlabelled data, e.g. clustering (K-Means, DBSCAN) and dimensionality reduction (PCA). Astha's Music Clustering project is an example.",
 "Regression": "predicting a continuous number (like a price) from features; linear, polynomial, ridge and lasso regression are common forms.",
 "Classification": "predicting a category (spam/not spam). Common models: logistic regression, decision trees, random forest, SVM and KNN.",
 "Clustering": "grouping similar items without labels. K-Means partitions data into k groups around centroids; hierarchical clustering builds a tree of groups; DBSCAN finds dense regions and noise.",
 "K-Means": "a clustering algorithm that assigns points to the nearest of k centroids and repeatedly moves each centroid to the mean of its points until stable.",
 "PCA (Principal Component Analysis)": "a dimensionality reduction technique that projects data onto the directions with the most variance, reducing features while keeping information.",
 "Overfitting": "when a model memorises training data and performs poorly on new data. It is reduced with more data, regularisation, simpler models and cross-validation.",
 "Train/test split and cross-validation": "splitting data so a model is evaluated on examples it has never seen; cross-validation repeats this across several folds for a more reliable score.",
 "Model evaluation metrics": "accuracy, precision, recall and F1-score for classification (plus the confusion matrix), and MAE/MSE/R2 for regression.",
 "Feature engineering": "creating or transforming input variables (scaling, encoding categories, handling missing values) so models learn better.",
 "Exploratory Data Analysis (EDA)": "inspecting and visualising data (distributions, correlations, outliers) with Pandas and Matplotlib before modelling.",
 "Ensemble learning": "combining several models for better accuracy: bagging (random forest), boosting (AdaBoost, gradient boosting).",
 "Decision trees and random forest": "decision trees split data by feature questions; a random forest averages many trees to reduce overfitting.",
 "Gradient descent": "an optimisation method that repeatedly adjusts model weights in the direction that reduces the loss function; learning rate controls the step size.",
 "Neural network": "layers of connected neurons that learn weights; trained with forward passes, a loss function and backpropagation.",
 "Backpropagation": "the algorithm that computes how each weight contributed to the error and updates weights via gradient descent.",
 "Activation functions": "non-linear functions such as ReLU, sigmoid, tanh and softmax that let neural networks model complex patterns.",
 "CNN (Convolutional Neural Network)": "a deep learning model for images that slides small filters (kernels) over pixels to detect edges, textures and objects.",
 "RNN and LSTM": "models for sequences (text, time series) that keep a memory of earlier steps; LSTMs handle long-range dependencies better.",
 "Transformer": "a deep learning architecture based on self-attention that processes whole sequences in parallel; the foundation of modern LLMs.",
 "Attention mechanism": "lets a model weigh which other tokens matter most when representing each token.",
 "Embeddings": "dense number vectors that capture meaning, so similar words or documents are close together in vector space.",
 "Tokenization": "splitting text into tokens (words or sub-words) that a language model can process.",
 "NLP (Natural Language Processing)": "teaching machines to understand and generate human language: tokenization, embeddings, classification, translation and question answering.",
 "Large Language Model (LLM)": "a very large transformer trained on huge text corpora to predict the next token; used for chat, summarisation and code (e.g. GPT models).",
 "Prompt engineering": "designing clear instructions, context and examples so an LLM gives accurate, well-formatted answers.",
 "RAG (Retrieval Augmented Generation)": "a technique that retrieves relevant documents (using embeddings and a vector database) and feeds them to an LLM so answers are grounded in real data and hallucinations are reduced. This portfolio assistant uses it.",
 "Vector database": "a database that stores embeddings and finds the nearest ones quickly for semantic search; used in RAG.",
 "Hallucination": "when an LLM confidently states something untrue; RAG, good prompts and verification reduce it.",
 "Fine-tuning": "further training a pre-trained model on a smaller, task-specific dataset.",
 "LangChain": "a framework for building LLM applications by chaining prompts, retrieval, memory and tools.",
 "Computer vision": "teaching machines to understand images and video, typically with CNNs and libraries like OpenCV.",
 "MLOps": "practices for deploying, monitoring and updating ML models in production: APIs (FastAPI), containers (Docker), versioning (Git) and monitoring.",
 "Model deployment": "exposing a trained model as an API or service (for example FastAPI in a Docker container) so applications can use it.",
}


# ------------------------------------------------------------------------------------------------------------
# Intent routing: phrasing the keyword search can't catch (pronouns, "how is she", personal questions, "who are you").
# The matching FAQ entry (by its key) is put first in the context.
# ------------------------------------------------------------------------------------------------------------
import re as _re

ROUTES = [
    ("personal", _re.compile(r"\b(married|marital|boyfriend|girlfriend|husband|wife|dating|relationship status|parents?|father|mother|family|siblings?|religion|caste|aadhaar|pan card|home address|personal life|private life)\b")),
    ("identity", _re.compile(r"\b(who are you|what are you|are you (astha|a bot|an ai|ai|human|real|chatgpt)|who (made|built|created|developed|trained) you|your (name|creator|owner)|relationship (with|to) astha|who is astha to you|how are you related)\b")),
    ("assess", _re.compile(r"\b(how is|how's|how good is|how was|rate|evaluate|assess|review|impression of)\b.*\b(she|her|candidate|person|applicant|astha|developer|girl)\b|\bis (she|the candidate|astha|the applicant) (good|any good|a good|worth|capable|skilled|talented|suitable|fit|qualified)\b|\bshould (we|i) hire\b")),
]


def route_intent(question: str):
    q = question.lower()
    for key, rx in ROUTES:
        if rx.search(q):
            return key
    return None


def build_chunks():
    """Turn FAQ + CONCEPTS + per-project link cards into resume chunks (id, content) for the retriever."""
    from .projects_snapshot import PROJECTS

    chunks = []
    for i, entry in enumerate(FAQ):
        questions, answer = entry[0], entry[1]
        key = entry[2] if len(entry) > 2 else f"faq_{i:03d}"
        chunks.append({
            "id": key,
            "content": "Question: " + " | ".join(questions) + "\nAnswer: " + answer,
        })
    for i, (term, text) in enumerate(CONCEPTS.items()):
        short = term.split(" (")[0].lower()  # "RAG (Retrieval Augmented Generation)" -> "rag"
        chunks.append({
            "id": f"concept_{i:03d}",
            "content": f"Concept: {term}. Question: what is {term.lower()} | what is {short} | explain {short} | {short} | does Astha know {short} | what is {short} in ai\n"
                       f"Answer: {term} is {text} It is part of what Astha studies in her C-DAC AI/ML program.",
        })
    # one searchable card per project, with clickable markdown links
    for i, p in enumerate(PROJECTS):
        links = []
        if p["demo"]:
            links.append(f"[Live demo]({p['demo']})")
        if p["code"]:
            links.append(f"[Code on GitHub]({p['code']})")
        chunks.append({
            "id": f"projectlinks_{i:03d}",
            "content": f"Project links: {p['title']} ({', '.join(p['categories'])}). Question: link to {p['title']} | {p['title']} github link | {p['title']} live demo | {p['title']} code\n"
                       f"Answer: {p['title']} - " + (" · ".join(links) or "no public links yet") + f". Tech: {', '.join(p['tags'])}.",
        })
    return chunks
