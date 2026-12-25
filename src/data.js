/* Single source of truth for projects and skills. Everything here is taken from resume.pdf.
   project.stack lists the résumé's "Tech Stack" line verbatim; for the ML and deep learning
   projects it also adds the algorithms/architectures the résumé names in that project's text. */
window.SITE = (() => {
const GH = 'https://github.com/Adityaparit02';

const cats = {
  web:        'Full-stack and web',
  automation: 'Python automation',
  genai:      'Generative AI and LLMs',
  deep:       'Deep learning',
  ml:         'Machine learning',
  systems:    'Java, backend and systems'
};

const ML_STACK = ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'];
const ML_NOTE = 'Built as an end-to-end ML pipeline covering data collection, preprocessing, feature engineering, model training, evaluation, visualization and prediction.';

const projects = [
  /* ---------- Full-stack and web ---------- */
  { id: 'agri-portal', cat: 'web', title: 'Agriculture Department Citizen Service Portal', kind: 'Full-stack web application', live: true,
    stack: ['Python', 'Flask', 'PostgreSQL', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'AWS EC2', 'Nginx', 'Gunicorn'],
    also: ['Secure Authentication', 'Rate Limiting', 'Email Automation'],
    points: [
      'Developed and deployed a bilingual (English and Marathi) citizen service portal for the District Superintendent Agriculture Office, Kolhapur, giving farmers and citizens digital access to agricultural services.',
      'Built complaint registration and tracking, agricultural scheme information, office notices, FAQs and contact services with multilingual support for rural users.',
      'Designed an admin dashboard to manage complaints, update request statuses, publish notices and monitor citizen service requests.',
      'Implemented automated email notifications for complaint registration and status updates, document uploads, secure authentication, rate limiting and database-driven workflows.',
      'Deployed to production on AWS EC2 using Nginx as a reverse proxy and Gunicorn as the WSGI application server.'
    ] },
  { id: 'gene-chain-vault', cat: 'web', title: 'Gene Chain Vault', kind: 'Blockchain-based secure genetic data management',
    stack: ['Blockchain', 'Solidity', 'Smart Contracts', 'HTML', 'CSS', 'JavaScript', 'Backend Integration'],
    points: [
      'Designed a blockchain-based vault that lets users store, manage and control access to their personal genomic data.',
      'Implemented a consent-driven access workflow in which researchers request access and users approve or revoke permissions, with every action recorded immutably on the blockchain for auditability.',
      'Built an in-app chat feature for users and researchers to discuss research purpose before consent is granted.',
      'Created separate user and researcher dashboards to track granted access, accessible datasets and interaction history while preserving data privacy.'
    ] },
  { id: 'agri-advisory', cat: 'web', title: 'Agricultural Advisory System', kind: 'Full-stack web application', lead: 'Team lead',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'PostgreSQL'],
    also: ['Team Leadership', 'Requirement Gathering'],
    points: [
      'Designed a web platform that provides crop and farming recommendations based on geographic location and crop type.',
      'Collected and modeled input parameters to generate tailored cultivation suggestions.',
      'Led a 5-member team, coordinated task allocation, and gathered requirements from local farmers and teachers to shape the feature set.'
    ] },
  { id: 'waste-reporting', cat: 'web', title: 'Illegal Waste Reporting and Management System', kind: 'Civic-tech web application',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'PostgreSQL'],
    points: [
      'Developed a citizen portal for reporting illegal waste dumping in Kolhapur with image uploads and GPS-based location capture.',
      'Configured an alert workflow to notify municipal authorities of new reports for faster response.',
      'Documented the end-to-end reporting workflow and presented the solution to faculty and peers as a civic-tech product for Kolhapur municipal bodies.'
    ] },
  { id: 'mental-health', cat: 'web', title: 'Mental Health Assessment and Guidance System', kind: 'Web application',
    stack: ['HTML', 'CSS', 'JavaScript'],
    points: [
      'Built a 30-question self-assessment tool for students and staff to evaluate mental well-being.',
      'Implemented automatic scoring with personalized recommendations and support resources.',
      'Planned the question flow with peers to keep language simple and non-judgmental, and designed an accessible, empathetic UI to encourage honest responses.'
    ] },

  /* ---------- Python automation ---------- */
  { id: 'assignment-tracker', cat: 'automation', title: 'Assignment Tracker', kind: 'Python automation system',
    stack: ['Python', 'Gmail API', 'Google OAuth 2.0', 'SQLite', 'Tkinter', 'Rich', 'HTML', 'CSS'],
    also: ['Python Automation', 'Email Automation'],
    log: ['gmail: signed in with OAuth 2.0', 'scan: new assignment found, saved to SQLite', 'match: submission linked to its batch', 'deadlines: upcoming and overdue updated', 'report: HTML summary emailed to recipients'],
    points: [
      'Developed an automated assignment management system that monitors Gmail for new assignments and submissions to track academic tasks and deadlines centrally.',
      'Implemented batch-wise assignment detection, submission tracking, deadline management and progress calculation backed by a SQLite database.',
      'Built a Rich-powered CLI dashboard and a Tkinter GUI showing assignment status, upcoming and overdue deadlines, submission progress and interactive deadline entry.',
      'Integrated the Gmail API with OAuth 2.0 to securely scan emails, detect submissions, and automatically generate and send HTML email reports to multiple recipients.'
    ] },
  { id: 'gitaverse', cat: 'automation', title: 'GitaVerse', kind: 'Python automation and cloud-scheduled email service',
    stack: ['Python', 'JSON', 'HTML', 'SMTP', 'Git', 'GitHub Actions', 'Cron', 'GitHub Secrets', 'python-dotenv', 'Python Logging'],
    also: ['Python Automation', 'Email Automation', 'Task Scheduling', 'Environment Variables', 'Error Handling'],
    log: ['cron: daily run started on GitHub Actions', 'state: next verse read from chapter JSON', 'smtp: credentials loaded from GitHub Secrets', 'mail: HTML verse sent to subscribers', 'state: progress saved for tomorrow'],
    points: [
      'Developed a modular Python automation system that emails a daily Bhagavad Gita verse to multiple subscribers in HTML format.',
      'Implemented chapter-wise JSON data management with automatic verse progression and persistent state tracking across all 18 chapters.',
      'Designed reusable modules for verse retrieval, formatting, state management, subscriber management, structured logging and error handling.',
      'Secured Gmail SMTP credentials with environment variables and GitHub Secrets.',
      'Deployed the workflow on GitHub Actions with cron scheduling, so it runs daily without a local machine staying online.'
    ] },
  { id: 'data-shield', cat: 'automation', title: 'Marvellous Data Shield', kind: 'Automated backup and file monitoring system',
    stack: ['Python', 'OS Module', 'hashlib', 'shutil', 'schedule'],
    also: ['Python Automation', 'MD5 Hashing', 'Checksum-Based File Verification', 'Backup Automation', 'File Monitoring', 'Task Scheduling'],
    log: ['schedule: backup run started', 'md5: comparing checksums with last run', 'sync: new and modified files copied', 'archive: backup archive created', 'report: summary printed to console'],
    points: [
      'Developed an automated backup and monitoring system to securely manage and synchronize important data directories.',
      'Implemented MD5 checksum-based file comparison to detect newly added and modified files efficiently.',
      'Scheduled periodic backups with incremental file synchronization and archive creation.',
      'Built a command-line utility for backup management with real-time reporting.'
    ] },
  { id: 'platform-surveillance', cat: 'automation', title: 'Marvellous Platform Surveillance System', kind: 'System monitoring automation',
    stack: ['Python', 'psutil', 'OS Module', 'schedule'],
    also: ['Python Automation', 'Process and System Monitoring', 'Logging', 'Task Scheduling'],
    log: ['psutil: reading CPU and RAM usage', 'psutil: disk and network statistics', 'proc: snapshot of running processes', 'log: report written', 'schedule: next run queued'],
    points: [
      'Developed a system monitoring tool that tracks system performance and process activity.',
      'Logged CPU usage, RAM utilization, disk statistics, network activity and running processes in real time using psutil.',
      'Scheduled periodic log generation and built a CLI utility with detailed reports for system administration.'
    ] },
  { id: 'duplicate-cleaner', cat: 'automation', title: 'Duplicate File Cleaner and Log Automation', kind: 'Python automation system',
    stack: ['Python', 'OS Module', 'hashlib (MD5)', 'schedule', 'smtplib'],
    also: ['Python Automation', 'Checksum-Based File Verification', 'Logging', 'Email Automation', 'Task Scheduling'],
    log: ['scan: walking the target directory', 'md5: grouping files by checksum', 'clean: duplicate copies deleted', 'log: timestamped log file written', 'smtplib: log emailed for audit'],
    points: [
      'Developed a script that periodically detects and deletes duplicate files in a directory using MD5 checksum comparison.',
      'Generated timestamped log files for every execution and emailed them automatically via smtplib for audit purposes.'
    ] },
  { id: 'process-logger', cat: 'automation', title: 'Automated System Process Logger with Scheduling', kind: 'Python automation system',
    stack: ['Python', 'psutil', 'OS Module', 'schedule', 'time'],
    also: ['Python Automation', 'Process and System Monitoring', 'Logging', 'Task Scheduling'],
    log: ['config: log folder and interval set by user', 'psutil: PID, name, user, memory', 'log: timestamped file written', 'dirs: log folder organised', 'schedule: waiting for next interval'],
    points: [
      'Developed a process logger that periodically records running process details (PID, name, user, memory usage) into timestamped log files.',
      'Added user-defined log folders and scheduling intervals, with directory management for organized, hands-free log collection.'
    ] },

  /* ---------- Generative AI ---------- */
  { id: 'dronacharya', cat: 'genai', title: 'Dronacharya (RevisionAI)', kind: 'AI-powered coding revision platform',
    stack: ['Python', 'Streamlit', 'SQLite', 'Ollama', 'Local LLM', 'Prompt Engineering'],
    points: [
      'Developed an AI-powered coding revision platform that ingests the source code files from all Marvellous Infosystems training batches and turns them into practice material.',
      'Used a locally hosted LLM through Ollama to analyze each program and generate a fresh problem statement along with the key programming concepts it covers.',
      'Built an interactive Streamlit interface with SQLite-backed data persistence for structured revision sessions.',
      'Runs fully offline on a local LLM, keeping source code private with no dependency on paid cloud APIs.'
    ] },
  { id: 'doc-qa', cat: 'genai', title: 'Intelligent Document Question Answering System', kind: 'RAG and LLM application',
    stack: ['Python', 'Streamlit', 'FAISS', 'Sentence Transformers', 'Ollama', 'Llama 3', 'PyPDF2', 'NumPy'],
    also: ['RAG', 'Embeddings', 'Semantic Search', 'Vector Databases'],
    points: [
      'Developed a Retrieval-Augmented Generation (RAG) application that answers questions about uploaded PDF documents using a locally hosted LLM.',
      'Implemented PDF text extraction, document chunking and semantic embedding generation with Sentence Transformers.',
      'Built FAISS vector search to retrieve the most relevant document chunks for each query.',
      'Integrated Ollama with Llama 3 to generate context-aware answers, delivered through an interactive Streamlit web interface.'
    ] },
  { id: 'smarthire', cat: 'genai', title: 'Marvellous SmartHire', kind: 'AI mock interview agent',
    stack: ['Python', 'LLMs', 'Ollama', 'Llama 3', 'Streamlit', 'Prompt Engineering'],
    also: ['AI Agents'],
    points: [
      'Developed an AI-powered mock interview agent that conducts technical interviews and evaluates candidate answers.',
      'Used LLMs to generate interview questions, analyze responses, and return detailed feedback with scoring.',
      'Implemented performance analysis and automated interview report generation using prompt engineering and AI agent concepts.'
    ] },

  /* ---------- Deep learning ---------- */
  { id: 'emotion', cat: 'deep', title: 'Real-Time Emotion Detection', kind: 'CNN and OpenCV', demo: 'emotion',
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Matplotlib'], also: ['CNN', 'Computer Vision'],
    points: [
      'Developed a real-time facial emotion recognition system that classifies happy, sad, angry, surprised and neutral expressions from live webcam input.',
      'Preprocessed facial images with grayscale conversion, resizing and normalization.',
      'Designed and trained a CNN with convolutional, pooling, dropout and dense layers and a Softmax output for multi-class classification.',
      'Integrated OpenCV Haar Cascade and DNN face detectors and displayed predicted labels with bounding boxes on live video frames.'
    ] },
  { id: 'image-classification', cat: 'deep', title: 'Real-Time Image Classification', kind: 'CNN and OpenCV', demo: 'cnn',
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Matplotlib'], also: ['CNN', 'Computer Vision'],
    points: [
      'Developed a real-time image classification system for webcam-based object recognition using a Convolutional Neural Network.',
      'Applied image preprocessing, normalization and data augmentation to improve model accuracy.',
      'Displayed live classification output on video frames.'
    ] },
  { id: 'stock-lstm', cat: 'deep', title: 'Financial Time Series Forecasting', kind: 'LSTM', demo: 'lstm',
    stack: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'], also: ['LSTM'],
    points: [
      'Developed a stock price forecasting model using LSTM networks on historical Reliance Industries stock data.',
      'Implemented data preprocessing and time-series sequence generation for model training.',
      'Evaluated predictions using RMSE and MAE and visualized actual versus predicted prices.'
    ] },
  { id: 'crack-detection', cat: 'deep', title: 'Surface Crack Detection', kind: 'CNN', demo: 'crack',
    stack: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Scikit-learn', 'Matplotlib'], also: ['CNN', 'Computer Vision'],
    points: [
      'Developed a CNN-based binary classifier that detects cracks on industrial surface images for automated defect detection.',
      'Implemented image preprocessing and feature extraction, and visualized predictions and performance metrics.'
    ] },
  { id: 'text-sentiment', cat: 'deep', title: 'Text Sentiment Analysis', kind: 'RNN and LSTM', demo: 'sentiment',
    stack: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'NumPy', 'Matplotlib'], also: ['RNN', 'LSTM', 'NLP', 'Word Embeddings'],
    points: [
      'Built an LSTM-based Recurrent Neural Network that classifies movie reviews and social media posts as positive, negative or neutral.',
      'Implemented tokenization, stopword removal, sequence padding and word embeddings (Word2Vec, GloVe, embedding layer).',
      'Added dropout layers to reduce overfitting and trained with the Adam optimizer and cross-entropy loss.'
    ] },

  /* ---------- Machine learning (13) ---------- */
  ...[
    ['loan-default', 'Loan Default Prediction', 'Applied Random Forest and Gradient Boosting for financial risk analysis and loan repayment prediction.', ['Random Forest', 'Gradient Boosting', 'Classification'], 'forest'],
    ['breast-cancer', 'Breast Cancer Detection', 'Built classification models using Logistic Regression and Support Vector Machine (SVM).', ['Logistic Regression', 'SVM', 'Classification'], 'svm'],
    ['diabetes', 'Diabetes Detection System', 'Developed a healthcare prediction model on medical datasets for diabetes classification.', ['Classification'], 'sigmoid'],
    ['titanic', 'Titanic Survival Predictor', 'Built Decision Tree and Logistic Regression classifiers to predict passenger survival probability.', ['Decision Tree', 'Logistic Regression', 'Classification'], 'tree'],
    ['house-price', 'House Price Prediction', 'Implemented regression algorithms to estimate real estate prices from multiple property features.', ['Regression'], 'line'],
    ['ad-click', 'Ad Click Prediction', 'Predicted advertisement click probability from user behavior data using classification techniques.', ['Classification'], 'split'],
    ['customer-segmentation', 'Customer Segmentation', 'Applied K-Means Clustering to group customers for targeted marketing analysis.', ['K-Means', 'Clustering'], 'kmeans'],
    ['movie-recommendation', 'Movie Recommendation Engine', 'Developed recommendation logic using clustering and similarity-based techniques.', ['Recommendation Systems', 'Clustering'], 'matrix'],
    ['ensemble-sentiment', 'Sentiment Analysis', 'Improved text sentiment classification using ensemble methods (Bagging and Boosting).', ['Bagging', 'Boosting', 'Ensemble Learning'], 'ensemble'],
    ['wine-iris', 'Wine and Iris Classification', 'Built multi-class classifiers using KNN, Decision Tree and Random Forest.', ['KNN', 'Decision Tree', 'Random Forest'], 'knn'],
    ['head-brain', 'Head Brain Analysis', 'Applied regression and predictive analytics to study correlation patterns in structured data.', ['Regression', 'Predictive Analytics'], 'scatter'],
    ['ml-pipeline', 'Industrial ML Pipeline Implementation', 'Implemented an end-to-end MLOps-style workflow covering data preprocessing, model training, testing, evaluation, visualization and prediction generation across multiple ML projects.', ['ML Pipelines', 'Model Training', 'Model Evaluation'], 'pipeline'],
    ['data-viz', 'Data Visualization and Analytics', 'Performed EDA, statistical analysis, dashboard generation and graphical reporting on real-world datasets.', ['EDA', 'Statistical Analysis', 'Data Visualization'], 'bars']
  ].map(([id, title, text, algos, glyph]) => ({ id, cat: 'ml', title, kind: 'Machine learning case study', glyph, stack: ML_STACK.concat(algos), points: [text, ML_NOTE] })),

  /* ---------- Java, backend and systems (9) ---------- */
  { id: 'marvellous-portal', cat: 'systems', lang: 'Java', title: 'Marvellous Full Stack Portal', kind: 'Batch and student management portal',
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'JavaScript', 'HTML5', 'CSS3', 'GitHub Actions'], also: ['Unit Testing'],
    points: [
      'Built a full-stack portal with Spring Boot and MongoDB for managing training batches and students, exposing 19 REST endpoints across batches, students and health checks.',
      'Implemented seat-limited enrolment that links students to batches, with search, filters, sorting, dashboard statistics and CSV export.',
      'Added service-layer validation and a global exception handler that returns one consistent JSON error format.',
      'Designed a responsive single-page dashboard in HTML, CSS and JavaScript with card and table views, modals and dark mode.',
      'Wrote 16 JUnit 5 and Mockito unit tests for the service layer and a GitHub Actions workflow that builds and tests every push.'
    ] },
  { id: 'file-packer', cat: 'systems', lang: 'Java', title: 'File Packer and Unpacker with Encryption', kind: 'Java application',
    stack: ['Java', 'Java Swing', 'Cryptography'],
    points: [
      'Developed a secure file archiving utility that packs and unpacks files with encryption and metadata preservation.',
      'Designed a graphical user interface using Java Swing.'
    ] },
  { id: 'chat-messenger', cat: 'systems', lang: 'Java', title: 'Chat Messenger with Log Facility', kind: 'Network programming',
    stack: ['Java', 'TCP/IP', 'Socket Programming'],
    points: [
      'Implemented a real-time client-server messaging application using TCP sockets.',
      'Maintained timestamp-based chat logs to keep communication records.'
    ] },
  { id: 'study-tracker', cat: 'systems', lang: 'Java', title: 'Marvellous Study Tracker', kind: 'Java application',
    stack: ['Java'],
    points: ['Developed a console-based study activity tracker with CSV export functionality.'] },
  { id: 'ftp-server', cat: 'systems', lang: 'C', title: 'Concurrent FTP Server', kind: 'Network and system programming',
    stack: ['C', 'TCP/IP', 'Socket Programming', 'POSIX Threads'],
    points: ['Developed a multi-client FTP server using TCP socket programming and POSIX threads to handle concurrent client requests.'] },
  { id: 'cvfs', cat: 'systems', lang: 'C', title: 'Customized Virtual File System (CVFS)', kind: 'Linux system programming',
    stack: ['C', 'Operating System Concepts'], also: ['File Systems'],
    points: [
      'Simulated Linux-like file system operations through custom shell commands.',
      'Implemented an inode-based internal architecture for file organization and file handling operations.'
    ] },
  { id: 'kernel-utils', cat: 'systems', lang: 'C', title: 'Kernel Interface Utility Suite', kind: 'Linux system programming',
    stack: ['C', 'Linux System Programming'], also: ['/proc File System', 'Process Management'],
    points: ['Developed system-level utilities that monitor processes and system resources using the /proc file system.'] },
  { id: 'memory-inspector', cat: 'systems', lang: 'C', title: 'Marvellous Process Memory Inspector', kind: 'System programming',
    stack: ['C', 'Memory Management'],
    points: ['Analyzed the virtual memory layout of running processes and visualized their memory segments.'] },
  { id: 'ds-library', cat: 'systems', lang: 'C++', title: 'Generalized Data Structures Library', kind: 'C++ template library',
    stack: ['C++', 'Templates', 'Generic Programming'], also: ['DSA'],
    points: [
      'Built a single-file generic C++ library of linear data structures: singly and doubly linear linked lists, singly and doubly circular linked lists, a stack and a queue.',
      'Used class templates so every structure works with any data type, with SNode and DNode template structures for singly and doubly linked nodes.',
      'Added destructors that free every node, and tested each class with 60,000 random operations under AddressSanitizer.'
    ] }
];

/* Skills, ordered from the lowest layer to the highest. "Short|Full name" when the résumé uses a long form. */
const layers = [
  { id: 'kernel', name: 'Kernel and OS', groups: [
    ['System and network programming', ['Linux System Programming', 'TCP/IP', 'Socket Programming', 'POSIX Threads|Multithreading (POSIX Threads)', 'Process Management', 'Memory Management', '/proc File System', 'File Systems']],
    ['Operating systems', ['Linux|Linux (Ubuntu, CentOS)', 'UNIX', 'Windows', 'macOS']],
    ['Computer science fundamentals', ['DSA|Data Structures and Algorithms', 'OOP|Object-Oriented Programming', 'Operating Systems', 'DBMS|Database Management Systems', 'Computer Networks', 'OS Internals|Operating System Internals', 'System Programming', 'Procedural Programming', 'Scripting', 'Problem Solving']]
  ]},
  { id: 'languages', name: 'Languages', groups: [
    ['Programming languages', ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL', 'Kotlin', 'C# (.NET)', 'PHP', 'Solidity']]
  ]},
  { id: 'backend', name: 'Backend', groups: [
    ['Backend development', ['Spring Boot', 'Spring Framework', 'Hibernate/JPA', 'RESTful Web Services', 'REST API Development', 'Microservices', 'Flask', 'Node.js', 'Express.js']],
    ['Application servers', ['Apache Tomcat', 'Oracle WebLogic', 'IBM WebSphere']]
  ]},
  { id: 'interfaces', name: 'Interfaces', groups: [
    ['Frontend and web', ['HTML5', 'CSS3', 'Responsive Web Design', 'Streamlit', 'Java Swing']],
    ['Mobile', ['Android Studio']]
  ]},
  { id: 'data', name: 'Data', groups: [
    ['Databases', ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Oracle (PL/SQL)', 'SQL Server|Microsoft SQL Server', 'JSON-Based Data Management', 'File-Based State Management']],
    ['Python libraries', ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'OpenCV', 'NLTK', 'Tkinter', 'Rich', 'psutil', 'hashlib', 'shutil', 'schedule', 'smtplib', 'python-dotenv', 'PyPDF2', 'OS Module']],
    ['Data science and analytics', ['Data Cleaning', 'Data Preprocessing', 'EDA|Exploratory Data Analysis', 'Data Visualization', 'Statistical Analysis', 'Feature Engineering', 'SQL-Based Analysis', 'Predictive Analytics']],
    ['Business intelligence', ['Power BI', 'DAX', 'Advanced Excel', 'Pivot Tables', 'VLOOKUP']]
  ]},
  { id: 'ml', name: 'Machine learning', groups: [
    ['Concepts', ['Supervised Learning', 'Unsupervised Learning', 'Regression', 'Classification', 'Clustering', 'Ensemble Learning', 'Recommendation Systems', 'Model Training', 'Model Evaluation', 'ML Pipelines']],
    ['Algorithms', ['Linear Regression', 'Logistic Regression', 'Decision Tree', 'Random Forest', 'SVM|Support Vector Machine', 'KNN|K-Nearest Neighbors', 'K-Means|K-Means Clustering', 'Gradient Boosting', 'Bagging', 'Boosting']]
  ]},
  { id: 'deep', name: 'Deep learning', groups: [
    ['Deep learning and computer vision', ['ANN|Artificial Neural Networks', 'CNN|Convolutional Neural Networks', 'RNN|Recurrent Neural Networks', 'LSTM|Long Short-Term Memory', 'TensorFlow', 'Keras', 'Computer Vision', 'NLP|Natural Language Processing', 'Word Embeddings|Word Embeddings (Word2Vec, GloVe)']]
  ]},
  { id: 'genai', name: 'Generative AI', groups: [
    ['Generative AI and LLMs', ['LLMs|Large Language Models', 'RAG|Retrieval-Augmented Generation', 'Prompt Engineering', 'AI Agents', 'Ollama', 'Llama 3', 'Hugging Face Transformers', 'GPT and BERT', 'FAISS', 'Sentence Transformers', 'Vector Databases', 'Semantic Search', 'Embeddings']]
  ]},
  { id: 'automation', name: 'Automation', groups: [
    ['Automation', ['Python Automation', 'RPA|Robotic Process Automation', 'Email Automation', 'Gmail API', 'SMTP', 'File Handling', 'Task Scheduling', 'Cron Jobs', 'Logging', 'Backup Automation', 'File Monitoring', 'Process and System Monitoring', 'OS-Level Automation']]
  ]},
  { id: 'cloud', name: 'Cloud, DevOps and security', groups: [
    ['Cloud, DevOps and deployment', ['AWS EC2', 'Nginx', 'Gunicorn', 'GitHub Actions', 'CI/CD Workflows', 'GitHub Secrets', 'Environment Variables', 'macOS Automator']],
    ['Security', ['OAuth 2.0', 'Secure Authentication', 'Rate Limiting', 'Cryptography Fundamentals', 'MD5 Hashing', 'Checksum-Based File Verification', 'Blockchain', 'Smart Contracts']]
  ]}
];

/* Around every layer */
const around = [
  ['Tools and IDEs', ['Git', 'GitHub', 'Version Control', 'IntelliJ IDEA', 'VS Code|Visual Studio Code', 'Visual Studio', 'WebStorm', 'Jupyter Notebook', 'Anaconda', 'Google Colab', 'venv|Python Virtual Environments (venv)']],
  ['Testing and debugging', ['Unit Testing', 'Debugging', 'Log Analysis', 'Error Handling']],
  ['Project management', ['Agile', 'Scrum', 'Kanban', 'Project Planning', 'Requirement Gathering', 'Task Breakdown', 'Technical Documentation', 'Stakeholder Communication', 'Team Coordination', 'Team Leadership']]
];

/* Tech-stack spellings that differ from the skill chip they belong to. */
const aliases = {
  'HTML': ['HTML5'], 'CSS': ['CSS3'], 'Google OAuth 2.0': ['OAuth 2.0'], 'REST APIs': ['REST API Development', 'RESTful Web Services'],
  'Cron': ['Cron Jobs'], 'Python Logging': ['Logging'], 'JSON': ['JSON-Based Data Management'], 'Local LLM': ['LLMs'],
  'Cryptography': ['Cryptography Fundamentals'], 'Operating System Concepts': ['Operating Systems'],
  'hashlib (MD5)': ['hashlib', 'MD5 Hashing'], 'Templates': ['C++'], 'Generic Programming': ['C++'],
  'Git': ['Git', 'Version Control'], 'GitHub Actions': ['GitHub Actions', 'CI/CD Workflows'], 'time': []
};

return { GH, cats, projects, layers, around, aliases };
})();
