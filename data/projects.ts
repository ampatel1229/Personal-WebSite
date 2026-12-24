const repo = "https://github.com/ampatel1229/";
const folders = repo + "Personal-Projects/tree/main/";
export const projects = [
  {
    name: "Formula 1 Performance Analytics Dashboard",
    visual: "racing",
    categories: ["Sports Analytics", "Data Engineering", "Data Analytics"],
    technologies: ["Python", "Pandas", "FastF1", "Streamlit", "Plotly"],
    source: repo + "f1-dashboard",
    overview:
      "I used FastF1 telemetry to compare lap pace, sector times and tire strategy. In Bahrain, Leclerc hit 324 km/h on his fastest lap. Verstappen was quicker in all three sectors.",
    problem:
      "A finishing position hides the stints and sectors where one driver gained time on another.",
    approach:
      "I used FastF1 to retrieve session data and organized each comparison around two drivers in a race or qualifying session.",
    implementation:
      "The pipeline cleans and validates time-series data, caches results and feeds interactive Plotly charts in Streamlit.",
    results:
      "At the 2024 Bahrain Grand Prix, Verstappen’s fastest race lap took 1:32.608. Leclerc’s took 1:34.090. The biggest gap came in sector two, where Leclerc lost 0.734 seconds.",
  },
  {
    name: "InteliNFL / InteliCFB Analytics Dashboard",
    visual: "football",
    categories: ["Sports Analytics", "Data Engineering", "Data Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "Streamlit", "Plotly"],
    source: repo + "InteliNFL-InteliCFB",
    overview:
      "I standardized NFL and college play-by-play data across five views. Explore how the Giants’ win probability changed during their 34–17 victory over Philadelphia.",
    problem:
      "As a Giants fan, I wanted to understand which decisions shaped a game beyond the final score. Professional and college play data use different formats.",
    approach:
      "I built parallel pipelines that standardize plays and calculate comparable metrics for both leagues.",
    implementation:
      "Pandas and NumPy power calculations for EPA per play, success rate, yards per play, pass rate, explosive plays, quarterback efficiency and win probability.",
    results:
      "Five interactive views bring together seven or more metrics, game progression charts and automated insights.",
  },
  {
    name: "Securify",
    visual: "securify",
    categories: ["Cybersecurity", "Artificial Intelligence"],
    technologies: ["Python", "spaCy", "FastAPI", "React", "TypeScript"],
    source: repo + "securify",
    overview:
      "Tanish Misra and I built Securify to redact personal information before answering questions about a document. We reached the semifinals at the AlgoFest 2026 hackathon.",
    problem:
      "A shipping request might include a name, phone number and email address. Someone asking what needs to be shipped doesn’t need any of those details.",
    approach:
      "We split the task into two steps. First, we detect and replace personal details with labeled placeholders. Then we use the redacted passages to answer questions.",
    implementation:
      "Our Python pipeline combines spaCy named entity recognition with pattern matching for structured data such as phone numbers. A FastAPI backend connects the pipeline to a React interface where users can review redactions and flag missed details.",
    results:
      "At AlgoFest, we demonstrated how users could review redactions and ask questions about PDFs, Word documents (.docx) and plain text files.",
  },
  {
    name: "MSP Onboarding & Ticket Tracking System",
    visual: "msp",
    categories: ["IT Operations", "Cybersecurity"],
    technologies: ["JavaScript", "Supabase", "Netlify"],
    source: "confidential",
    overview:
      "At NextGear Technologies, I built a web app that helped our support team manage 5+ client and device onboardings. Clients could follow ticket updates in real time through a secure link.",
    problem:
      "Our support team needed a consistent way to track each onboarding while keeping each client’s information separate.",
    approach:
      "I created onboarding templates and separate workspaces for each client. Administrators, engineers and clients each had a view tailored to their role.",
    implementation:
      "I built the interface in JavaScript, used Supabase for real-time updates and deployed the app on Netlify. Secure links gave clients access to their own ticket status.",
    results:
      "Support staff and clients could follow the same ticket from intake through completion. The team used the same onboarding templates across clients and devices.",
  },
  {
    name: "ER Wait Time Prediction Model",
    visual: "er",
    categories: ["Machine Learning", "Healthcare Analytics", "Data Science"],
    technologies: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    source: repo + "ER-WaitTime-Model",
    overview:
      "I compared linear regression and random forest models in a Streamlit app that estimates wait times from staffing, capacity, urgency and arrival time.",
    problem:
      "The same number of arrivals can lead to very different waits depending on who needs care and what resources are available.",
    approach:
      "I compared linear regression with a random forest to explore how those factors work together.",
    implementation:
      "I prepared patient and operational inputs with Pandas and evaluated both models with MAE, RMSE and R² in Scikit-learn.",
    results:
      "On a 20% holdout from 20,000 project records, linear regression had a slightly lower mean absolute error (10.26 vs. 10.28 minutes). The random forest had a lower root mean squared error (12.93 vs. 13.00 minutes). These results apply to the project dataset. Clinical performance remains unverified.",
  },
  {
    name: "NFL Combine Statistical Analysis",
    visual: "combine",
    categories: ["Data Science", "Sports Analytics", "Statistical Analysis"],
    technologies: [
      "R",
      "ANOVA",
      "Multiple Linear Regression",
      "Statistical Visualization",
    ],
    source: repo + "NFL-Combine-ANOVA",
    overview:
      "I analyzed 531 athletes from the 2021 and 2022 NFL Combines. Sprint times differed significantly in 32 of 45 position comparisons.",
    problem:
      "How much does sprint performance vary by position, and how do weight, vertical jump and year relate to sprint times?",
    approach:
      "I cleaned 788 records, filtered to 531 athletes and ran an ANOVA with Tukey post-hoc comparisons.",
    implementation:
      "I fit a multiple regression in R using 376 complete records, then checked model diagnostics and visualized the relationships.",
    results:
      "32 of 45 position pairs showed statistically significant differences in 40-yard dash times in the Tukey comparisons.",
  },
  {
    name: "ScoutAI – AI Soccer Analyst",
    visual: "soccer",
    categories: ["Artificial Intelligence", "Sports Analytics"],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Gemini",
      "Anthropic",
    ],
    source: repo + "AI-Soccer-Analyst",
    overview:
      "Soccer scouting reports that link role-specific observations to moments in match video.",
    problem:
      "A player evaluation is hard to check when the reviewer has to search an entire match for the supporting play.",
    approach:
      "I organized observations around the player’s role and attached timestamps so reviewers can revisit the evidence.",
    implementation:
      "The TypeScript application combines a Next.js interface and Supabase with Gemini and Anthropic APIs.",
    results:
      "Each report pairs the player evaluation with timestamped video evidence.",
  },
  {
    name: "Credit Card Fraud Detector",
    visual: "fraud",
    categories: ["Machine Learning", "Financial Analytics", "Data Science"],
    technologies: [
      "Python",
      "Scikit-learn",
      "SMOTE",
      "Pandas",
      "Flask",
      "Matplotlib",
    ],
    source: folders + "Credit%20Card%20Fraud%20Detector",
    overview:
      "A comparison of two ways to find rare fraudulent transactions without flooding reviewers with false alarms.",
    problem:
      "Only 98 of the 56,962 test transactions were fraudulent. A high overall accuracy could hide a model that misses almost every case.",
    approach:
      "I used a stratified 80/20 split and scaled time and amount using training data. I compared class-weighted logistic regression with a 200-tree random forest trained after SMOTE oversampling.",
    implementation:
      "I checked confusion matrices, precision-recall curves and ROC curves. A Flask prototype accepts 30 inputs and displays a predicted class and probability. The saved model and scaler are separate from the public code.",
    results:
      "On the notebook’s test split, the forest flagged 82 of 98 frauds with 13 false alarms. Logistic regression caught 90, but flagged 1,386 legitimate transactions.",
  },
];
export const moreProjects = [
  {
    name: "Budget Assistant",
    description:
      "A Python and FastAPI budget assistant with document redaction, input checks and a workflow for preparing fine-tuning data.",
    source: repo + "Budget-Tracking",
  },
  {
    name: "The Data Mine Projects",
    description:
      "Purdue seminar notebooks on data cleaning, exploration and visualization in R.",
    source: folders + "Data%20Mine%20Projects",
  },
  {
    name: "F1 Pit Stop Calculator",
    description:
      "A Python simulation of when tire wear or fuel levels will force a stop.",
    source: folders + "F1-Coding",
  },
  {
    name: "Expense Tracker",
    description:
      "An itemized spending table with a running total in JavaScript.",
    source: folders + "Expense%20Tracker",
  },
  {
    name: "Income Tax Calculator",
    description:
      "A C++ exercise in conditional tax calculations by income and filing status.",
    source: repo + "Personal-Projects/blob/main/Income%20Tax%20Calculator.cpp",
  },
  {
    name: "Tower of Hanoi",
    description:
      "A Java implementation of the three-peg puzzle with move rules.",
    source: folders + "Tower%20of%20Hanoi",
  },
  {
    name: "Word Guessing Game",
    description:
      "A category-based letter guessing game in HTML, CSS and JavaScript.",
    source: folders + "Wordle%20(HTML_CSS_JS)",
  },
  {
    name: "NewsToday",
    description: "A static news homepage built with HTML and CSS.",
    source: folders + "News-Website",
  },
];
