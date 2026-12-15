export type Visual =
  | { type: 'chart'; src: string; alt: string }
  | { type: 'screenshot'; src: string; alt: string }
  | { type: 'code'; code: string; lang: string }
  | { type: 'pending'; note: string }

export interface Project {
  index: string
  title: string
  period: string
  tag: string
  summary: string
  detail: string[]
  stack: string[]
  metric?: string
  repo?: { url: string; label: string }
  tracks: string[]
  visual: Visual
}

const tournamentCode = `public abstract class Tournament implements Serializable {
    private ArrayList<Participant> participants = new ArrayList<>();
    private boolean teamBased;
    private Sport sport;
    private Participant winner;

    public abstract void viewTournament();

    public static ArrayList<Tournament> readTournamentFile(String fileName){
        ArrayList<Tournament> tournamentList = new ArrayList<>();
        try(ObjectInputStream objInStream =
                new ObjectInputStream(new FileInputStream(fileName))){
            try{
                while(true){
                    Object obj = objInStream.readObject();
                    if(obj instanceof Elimination){
                        tournamentList.add((Elimination) obj);
                    }
                    else{
                        tournamentList.add((RoundRobin) obj);
                    }
                }
            }
            catch(EOFException ex){}
        }
        catch(Exception ex){
            System.out.println(ex);
        }
        return tournamentList;
    }
}`

const dictionaryCode = `public void addWord(String s) throws WordAlreadyExistsException {
    try {
        dict.insertAVL(s);
    }
    catch (IllegalArgumentException ex) {
        throw new WordAlreadyExistsException();
    }
}

public boolean findWord(String s) {
    return dict.search(s);
}

public void deleteWord(String s) throws WordNotFoundException {
    try {
        dict.deleteAVL(s);
    }
    catch (NoSuchElementException ex) {
        throw new WordNotFoundException();
    }
}`

// Excerpt from the capstone's real-time script (reference/legacy_scripts/realTime.py), timing
// and print lines removed, one long line wrapped. Never pair this project with an accuracy figure.
const eegRealtimeCode = `while True:
    if board_shim.get_board_data_count() >= num_points:
        raw_data = board_shim.get_board_data(num_points)
        eeg_data = raw_data[eeg_channels]

        # Preprocessing
        filtered_data = np.array([apply_bandpass_filter(ch, fs=sampling_rate)
                                  for ch in eeg_data])
        interp_data = interpolate_channels(filtered_data)
        interp_data = zscore_normalize(interp_data)
        interp_data_epoch = interp_data[np.newaxis, :, :]

        # Relax Vs Motor Imagery Prediction
        prediction = pipelineRMI.predict(interp_data_epoch)

        # Signal => Motor Imagery
        if prediction[0] == 1:
            prediction = pipeline.predict(interp_data_epoch)
            cmd = map_dictionary.get(prediction[0], prediction[0])
            ser.write(bytes([cmd]))`

const plannerCode = `public class App extends Application {
    File courseOffering = new File("CourseOffering.csv");
    File degreePlan = new File("DegreePlanCSV.csv");
    File finishedCoursesFile = new File("FinishedCourses.csv");

    Student student =
        new Student(finishedArray(finishedCoursesFile), "M");
    Course[] CoursesInPlan = planExtractor(degreePlan);
    String[] offeredCoursesNames = offeredCourses(courseOffering);

    Section[] sections = displayedSections(
        courseOffering, offeredCoursesNames,
        CoursesInPlan, student
    );
}`

export const projects: Project[] = [
  {
    index: '01',
    title: 'SAIL Dashboard',
    period: 'Saudi Aramco, Jun–Aug 2024',
    tag: 'Production system',
    summary:
      'A full-stack project-tracking platform built for the Saudi Accelerated Innovation Lab, replacing a manual Excel workflow for the Technology Scouting and Incubation group.',
    detail: [
      'Designed and shipped a production application end to end: React, TypeScript, and Tailwind CSS on the frontend; Node.js, Express, and PostgreSQL on the backend. Deployed to a company VM via IIS.',
      'Built a linear-regression forecasting feature that projects upcoming months’ project volume from historical data, rendered as an actual-versus-predicted chart.',
      'Designed a normalized relational schema with correct cascade and null-on-delete behavior, a generic CRUD pattern for shared lookup tables, and a polymorphic file-attachment system reused across projects, companies, and dashboards.',
      'Continued the work remotely after the internship ended to complete the handoff, including recording setup and deployment walkthroughs for the team.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL'],
    tracks: ['featured', 'swe'],
    visual: { type: 'screenshot', src: 'sail-dashboard.jpg', alt: 'SAIL analytics dashboard showing project status, NPV, and technology track breakdown (scrubbed demo data)' },
  },
  {
    index: '17',
    title: 'Xposure',
    period: 'AgentX 2026 and IS CyberNext, team project',
    tag: 'Agentic AI / compliance',
    summary:
      'An AI agent that watches Saudi regulators for new editions of a regulation, finds exactly which clauses changed, traces what each change touches inside an organization, and turns it into prioritized actions, with a human approving every step. Bilingual (Arabic RTL and English), with all model inference running locally.',
    detail: [
      'Team entry for AgentX 2026 (SAMI challenge), later nominated at IS CyberNext, where the team won the Best Architecture award. Built the application codebase: backend, agent pipeline, and bilingual interface.',
      'Separated what code decides from what the model decides: clauses are aligned across editions by ID, then by multilingual embedding similarity in Qdrant, and the language model only labels changes that code already found. Priority, deadlines, and impact are computed in code, never by the model.',
      'Orchestrated the pipeline as a LangGraph agent (ingest, diff, impact, prioritize, policy) with Postgres-checkpointed pauses for human review. Agent edits to company documents stay in a sandbox, are versioned as diffs, and can be undone, with every step recorded in an audit log.',
      'Benchmarked four open-weight models on structured-output validity, accuracy, and latency, then ran the chosen model through a local Ollama server, since the challenge did not allow cloud LLM calls.',
      'Ran end to end on NCA’s Essential Cybersecurity Controls (2018 and 2024 editions): 208 clause changes classified, with escalated actions sent as tasks to Odoo ERP and their status synced back.',
    ],
    stack: ['FastAPI', 'LangGraph', 'PostgreSQL', 'Qdrant', 'Ollama', 'Next.js', 'TypeScript', 'Odoo'],
    metric: 'Best Architecture award, IS CyberNext 2026 (team)',
    tracks: ['featured', 'ai-ml', 'swe'],
    visual: { type: 'screenshot', src: 'xposure-change.jpg', alt: 'Xposure change detail: a new NCA ECC clause marked as detected by code and classified by the model, with the old and new clause text side by side' },
  },
  {
    index: '02',
    title: 'EEG-Controlled Prosthetic Arm',
    period: 'Senior Capstone',
    tag: 'Applied ML / embedded',
    summary:
      'A six-class motor-imagery classifier reading live EEG signals to drive a prosthetic arm in real time, built after extensive iteration across feature representations and model families.',
    detail: [
      'Iterated across several feature representations, including raw-signal, band-power, and CSP (Common Spatial Pattern) features, and across several model families, before arriving at a hybrid feature extractor and a simpler model that performed best.',
      'Addressed class imbalance with SMOTE, then reduced dimensionality with PCA before final classification.',
      'Final pipeline: an ensemble of Random Forest, XGBoost, and KNN for 6-class classification, trained on an IEEE benchmark EEG dataset.',
      'Designed a two-stage real-time architecture for deployment: a lightweight binary gatekeeper continuously checks for motor-imagery intent, only triggering the full 6-class classifier once intent is detected, which keeps compute load and false actuation low.',
      'Deployed on a Raspberry Pi against a MindRove EEG headset: Butterworth band-pass filtering, missing-channel interpolation, and z-score normalization feed the cascaded classifiers, with per-stage latency profiled live and the resulting command sent over serial to the prosthetic’s motors.',
    ],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'MNE', 'imbalanced-learn', 'Raspberry Pi'],
    tracks: ['featured', 'ai-ml'],
    visual: { type: 'code', code: eegRealtimeCode, lang: 'python' },
  },
  {
    index: '03',
    title: 'Build-It',
    period: 'Team project (4–5 people)',
    tag: 'Full-stack / community platform',
    summary:
      'A PC-building and community platform where users configure builds and get AI-estimated performance, alongside a social layer for sharing and discussing builds.',
    detail: [
      'Owned the community/user-interaction layer: a tag-filtered post feed with live counts, multi-field search, image uploads, view-count tracking, and a full comment system, all gated behind authentication.',
      'The team’s build-estimation feature uses the OpenAI API with carefully engineered prompts to return structured, validated performance estimates for a user’s selected components.',
      'Backend: Node.js, Express, MongoDB via Mongoose, Passport.js authentication.',
      'Delivered as part of a multi-person team using Git for version control throughout.',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Passport.js', 'Git'],
    repo: { url: 'https://github.com/Feras532/build-it', label: 'Team repository' },
    tracks: ['featured', 'swe'],
    visual: { type: 'screenshot', src: 'buildit-main.jpg', alt: 'Build-It landing page' },
  },
  {
    index: '14',
    title: 'ComplyX',
    period: 'AMAD Hackathon 2026, team of 3, then solo',
    tag: 'Compliance AI / RAG',
    summary:
      'An AI regulatory-compliance assistant for Saudi businesses: describe a product or upload a document and it checks the description against Saudi regulations, returning a scored report with per-article gap analysis, verbatim citations, and recommendations. Fully bilingual (Arabic RTL and English).',
    detail: [
      'Built for the AMAD Hackathon 2026 (Alinma Bank and Tuwaiq Academy) by a team of three, and expanded independently afterward. Contributed as the backend and AI engineer.',
      'Owned the retrieval and analysis backend: a FastAPI service over a self-hosted Qdrant vector store of 13,912 regulatory chunks across 11 Saudi corpora (SAMA, CMA, SDAIA/PDPL, ZATCA, NCA, and more), with local multilingual embeddings and Claude driving the findings through forced tool use.',
      'Designed a deterministic 0 to 100 scoring engine computed by a fixed penalty formula with severity gates, never by the language model, so a confirmed high-severity gap always caps the product in the high-risk band and the same input always yields the same score.',
      'Added a clarification interview that asks targeted questions about compliance-critical details before scanning, streamed the analysis into the UI over server-sent events, and built bilingual PDF export.',
      'Independently, after the hackathon, grew the corpus from 4 regulatory domains to 11 and added a bilateral contract-compliance reviewer and a workspace policy-scanning agent.',
    ],
    stack: ['FastAPI', 'Qdrant', 'Claude API', 'RAG', 'Next.js', 'TypeScript'],
    metric: '13,912 regulatory chunks · 11 corpora',
    repo: { url: 'https://github.com/afateel2/ComplyX', label: 'Repository' },
    tracks: ['featured', 'ai-ml', 'swe'],
    visual: { type: 'screenshot', src: 'complyx-input.jpg', alt: 'ComplyX product-scan input: regulator selection across 11 Saudi corpora and product-type picker' },
  },
  {
    index: '15',
    title: 'Bookress',
    period: 'Personal project',
    tag: 'Self-hosted web app',
    summary:
      'A self-hosted personal book library: a polished shelf for a digital collection, a security-hardened upload pipeline, and a custom-built in-app PDF reader with highlights, notes, translation, and reading-time tracking.',
    detail: [
      'Full-stack single-user app: a React and TypeScript frontend over a FastAPI backend with SQLite, covering shelf, series, collections, a stats dashboard, and full-text search across every book.',
      'Built the in-app PDF reader from scratch rather than using PDF.js: pages are rendered server-side with PyMuPDF behind a transparent word-level text layer, giving text selection, five-color highlights, per-page notes, a generated table of contents, in-book search, and select-to-translate.',
      'Hardened the upload pipeline: an extension allow-list, magic-byte validation, ClamAV antivirus scanning, and a PDF structural-heuristics check, with files held in quarantine until they pass and never served from it.',
      'Auto-OCRs scanned PDFs that have no text layer so search and highlighting work on them too, and logs reading sessions to drive reading-pace stats and a daily reading-time goal with carry-forward.',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'SQLite', 'PyMuPDF', 'ClamAV'],
    repo: { url: 'https://github.com/afateel2/Bookress', label: 'Repository' },
    tracks: ['featured', 'swe'],
    visual: { type: 'screenshot', src: 'bookress-library.jpg', alt: 'Bookress library shelf with cover grid, status badges, and reading progress' },
  },
  {
    index: '16',
    title: 'VocalClear',
    period: 'Personal project',
    tag: 'Real-time audio / desktop',
    summary:
      'A Windows desktop app for real-time microphone noise suppression. It runs in the system tray and routes the cleaned audio through a virtual cable so any app, like Discord or Zoom, picks it up automatically.',
    detail: [
      'Captures the microphone, runs AI noise suppression (RNNoise) with voice-activity detection to strip background noise, keyboard clicks, and fans, then streams the cleaned signal to a virtual audio device in real time.',
      'Built with PySide6 as a tray-first app with an oscilloscope-style live meter, an adjustable filtering-strength control, one-click pause and mute, and optional start-on-login.',
      'Detects a stronger DeepFilterNet3 model when the build tools are present and upgrades to it automatically, otherwise falling back to RNNoise with no compilation needed.',
      'Includes a soundboard for playing audio clips straight into the mic, and ships as a packaged Windows executable via PyInstaller.',
    ],
    stack: ['Python', 'PySide6', 'RNNoise', 'sounddevice', 'NumPy'],
    repo: { url: 'https://github.com/afateel2/VocalClear', label: 'Repository' },
    tracks: ['swe'],
    visual: { type: 'screenshot', src: 'vocalclear-main.jpg', alt: 'VocalClear tray app main window with live audio meters and RNNoise engine status' },
  },
  {
    index: '04',
    title: 'Codvel',
    period: 'Personal project',
    tag: 'Gamified learning platform',
    summary:
      'Codvel turns learning a programming language or library into a game. Users pick a topic, take a practice quiz generated specifically for it, and earn experience points and rewards as their skill grows.',
    detail: [
      'Three connected services work together: a website for users, a server that manages accounts and progress, and a separate AI service that writes new quiz questions on demand.',
      'The AI service reads real, public code examples for a chosen topic and uses them to generate a fresh set of multiple-choice, true/false, fill-in-the-blank, and short-answer questions each time, rather than pulling from a fixed question bank.',
      'A full points-and-rewards system sits on top: completing quizzes earns experience points, unlocks levels, cosmetic rewards, and a place on a leaderboard.',
      'Only the AI question-generation service is public and runnable right now. The rest of the platform is not yet deployed for public use.',
    ],
    stack: ['Next.js', 'Express', 'PostgreSQL', 'FastAPI', 'ChromaDB', 'Ollama / Llama 3'],
    repo: { url: 'https://github.com/afateel2/codvel_AI', label: 'AI service repository' },
    tracks: ['ai-ml'],
    visual: { type: 'screenshot', src: 'codvel-search.jpg', alt: 'Codvel skillset search page' },
  },
  {
    index: '05',
    title: 'Tournament Management System',
    period: 'Team course project',
    tag: 'Desktop application',
    summary:
      'A complete JavaFX desktop application for running both elimination-bracket and round-robin tournaments, taken from a written project brief through to a working system.',
    detail: [
      'Modeled the full domain in Java: Tournament, RoundRobin, Elimination, Team, Individual, Match, and Sport classes supporting both tournament formats from a single object model.',
      'Built separate admin and student views with login-gated access, tournament creation and registration flows, and persistence via Java serialization.',
      'Taken through the full software engineering lifecycle: requirements analysis, UML modeling (use case, class, activity, sequence diagrams), and implementation.',
    ],
    stack: ['Java', 'JavaFX', 'UML', 'OOP design'],
    repo: { url: 'https://github.com/Ali-SWE/SWE206-Project', label: 'Team repository' },
    tracks: ['swe'],
    visual: { type: 'code', code: tournamentCode, lang: 'java' },
  },
  {
    index: '06',
    title: 'Smart Road Safety System',
    period: 'IoT & AI Bootcamp, NITA',
    tag: 'IoT integration / edge deployment',
    summary:
      'A three-phase NITA program, run in collaboration with Cumulocity and PipeLogic, moving through Business, Technical, and Project stages and culminating in a team-built Road Safety System for intersection safety and emergency response coordination.',
    detail: [
      'As a team, built three coordinated pieces: real-time safety monitoring at intersections, automated accident detection with instant alerts, and a unified control center with dynamic routing for emergency services.',
      'Owned two pieces: connected a Sony camera and Raspberry Pi edge device to the Cumulocity and PipeLogic platforms (the detection itself ran on PipeLogic), and built the dashboard that turns the sensor data into safety metrics such as signal compliance, near-miss frequency, and pedestrian risk zones.',
      'Sensor and IoT data in this exercise was simulated, not live, as is standard for this kind of program setup.',
    ],
    stack: ['Raspberry Pi', 'Sony camera', 'PipeLogic', 'Cumulocity', 'Dashboards'],
    tracks: ['security'],
    visual: { type: 'screenshot', src: 'roadsafety-home.jpg', alt: 'Smart Road Safety System dashboard home' },
  },
  {
    index: '07',
    title: 'Penetration Testing & Honeypot Defense',
    period: 'ICS344, Information Security',
    tag: 'Offense + defense',
    summary:
      'A 4-person team project split across two phases: an initial attack phase against an undefended machine, then a defense phase replicating that same attack chain against a SIEM-monitored honeypot to see what actually gets detected.',
    detail: [
      'Phase 1, carried out by teammates: an attack chain (Caldera-driven TTPs, SQL injection, and an automated reconnaissance script) run against an undefended Metasploitable VM, with no honeypot or monitoring in place.',
      'Phase 2, owned and run individually end to end: built a 3-VM lab from scratch on a personal VirtualBox setup, a Kali attacker, a Glastopf honeypot, and a Wazuh SIEM, then replicated the team’s phase 1 attack chain against the honeypot while the SIEM monitored the network and logged the Kali VM’s activity.',
      'Compared what the SIEM actually detected against what the attacker VM was really doing, closing with a defense-techniques and recommendations write-up.',
    ],
    stack: ['Kali Linux', 'VirtualBox', 'Wazuh', 'Caldera', 'Glastopf', 'Metasploitable'],
    tracks: ['security'],
    visual: { type: 'screenshot', src: 'pentest-nmap.jpg', alt: 'nmap scan output from the penetration testing assignment' },
  },
  {
    index: '08',
    title: 'Uber Ride Data Analysis',
    period: 'ICS474, Big Data Analytics',
    tag: '3-person group project',
    summary:
      'A full analysis of 1,155 real Uber trips, cleaning, exploration, and modeling, done as a 3-person team.',
    detail: [
      'Cleaned and validated the dataset ahead of analysis to avoid skewed results.',
      'Full EDA across trip category, purpose, distance, and time-of-day, followed by SMOTE-balanced classification, regression with coefficient analysis, and decision-tree feature importance.',
    ],
    stack: ['Python', 'pandas', 'seaborn', 'imbalanced-learn'],
    tracks: ['ai-ml'],
    visual: { type: 'chart', src: 'uber-eda.png', alt: 'Exploratory data analysis plots from the Uber ride dataset' },
  },
  {
    index: '09',
    title: 'AI4I Predictive Maintenance',
    period: 'ISE291, Intro to Data Science',
    tag: 'Group project',
    summary:
      'A full data science lifecycle, start to finish, on an industrial predictive-maintenance dataset, completed before any of the later AI coursework.',
    detail: [
      'Cleaned and validated the dataset, then ran full EDA across the machine’s sensor readings.',
      'Compared regression, classification (Decision Tree, Random Forest), and clustering (KMeans, evaluated by Silhouette, Davies-Bouldin, and NMI scores).',
    ],
    stack: ['Python', 'pandas', 'seaborn', 'scikit-learn'],
    tracks: ['ai-ml'],
    visual: { type: 'chart', src: 'ai4i-eda.png', alt: 'Exploratory data analysis plots from the AI4I predictive maintenance dataset' },
  },
  {
    index: '10',
    title: 'Course Registration Planner',
    period: 'ICS108, Object-Oriented Programming',
    tag: 'Desktop application',
    summary:
      'A JavaFX desktop app that reads course offering and degree-plan data to help a student build a real registration schedule.',
    detail: [
      'Full OOP domain model (Student, Course, Section, Schedule) driving a CSV-backed app that filters remaining required courses, lists open sections, and builds a schedule from a selection basket.',
    ],
    stack: ['Java', 'JavaFX'],
    tracks: ['swe'],
    visual: { type: 'code', code: plannerCode, lang: 'java' },
  },
  {
    index: '11',
    title: 'Weather Forecasting',
    period: 'ISE487, Predictive Analytics Techniques',
    tag: 'Time series',
    summary:
      'Hourly weather data, forecast two ways: classical statistics and a neural network, compared head to head.',
    detail: [
      'Diagnosed non-stationarity via ACF and STL decomposition, then compared 9 Holt-Winters exponential smoothing variants, selecting the best by AIC.',
      'Built an LSTM forecaster from the same data using manual time-delay embedding, and compared its error against the classical models on held-out data.',
    ],
    stack: ['Python', 'statsmodels', 'TensorFlow/Keras'],
    tracks: ['ai-ml'],
    visual: { type: 'chart', src: 'weather-forecast.png', alt: 'Actual versus forecasted values from the weather time-series model' },
  },
  {
    index: '12',
    title: 'Coronary Heart Disease Risk Modeling',
    period: 'STAT413, Statistical Modelling & Inference',
    tag: 'Biostatistics',
    summary:
      'A properly validated logistic regression study of heart disease risk on the WCGS dataset (3,154 men followed for 8.5 years).',
    detail: [
      'Built four nested models, demographic through behavioral, selecting and validating by AIC, residual deviance, and AUC-ROC (0.62 for the simplest model, up to 0.755 for the full model).',
      'Confirmed goodness-of-fit on every model with the Hosmer-Lemeshow test, then identified age, cholesterol, blood pressure, smoking, and Type A behavior as the significant risk factors.',
    ],
    stack: ['R', 'Logistic regression', 'AUC-ROC', 'Hosmer-Lemeshow'],
    tracks: ['ai-ml'],
    visual: { type: 'chart', src: 'chd-roc.png', alt: 'ROC curves for the four nested logistic regression models, AUC 0.620 to 0.755' },
  },
  {
    index: '13',
    title: 'Dictionary, Backed by a Self-Built AVL Tree',
    period: 'ICS202, Data Structures',
    tag: 'Core data structures',
    summary:
      'A dictionary class backed by a generic, self-built AVL tree (not a library tree), with a full written complexity analysis.',
    detail: [
      'Generic self-implemented AVL tree (not java.util) backing add/find/delete word operations, all O(log n), plus file-based construction that loads a word list straight into the tree.',
      'A "find similar words" feature built on a self-implemented singly linked list, and a written complexity analysis covering every operation from construction through search.',
    ],
    stack: ['Java', 'AVL Tree', 'Linked Lists'],
    tracks: ['swe'],
    visual: { type: 'code', code: dictionaryCode, lang: 'java' },
  },
]
