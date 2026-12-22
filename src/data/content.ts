// Google Drive share link; replace it here when the resume changes
export const RESUME: string = 'https://drive.google.com/file/d/1c-cBM7pABxrtMlOlKFUQmCYaupDgte8E/view?usp=sharing'
export const EMAIL = 'sbhavanishankarreddy123@gmail.com'
export const PHONE = '+917416111863'
export const GITHUB = 'https://github.com/BhavaniSankarRS'
export const LINKEDIN = 'https://www.linkedin.com/in/sabbella-bhavani-sankar-reddy/'
const list = (s: string) => s.split('|')
const p = (title: string, cats: string, desc: string, stack: string, points: string, flow: string, repo?: string, tags = '') =>
  ({ title, cats: list(cats), desc, stack: list(stack), points: list(points), flow: list(flow), repo: repo && `${GITHUB}/${repo}`, tags: list(tags) })
export const projects = [
  p('AI-Powered E-Commerce Content Moderation', 'AI|Software', 'Product moderation using a dual-stage Gate–Scout architecture and a locally deployed Mistral 7B with structured prompts.', 'Python|Streamlit|Mistral 7B|GGUF|llama.cpp|Pandas', 'Local inference through llama-cpp-python|Gate-based moderation and Scout review workflow|Approval or rejection with confidence and reasoning|Interactive Streamlit dashboard', 'Product|Gate|Scout|Decision', 'AI-Powered-E-Commerce-Content-Moderation-System', 'Generative AI|Large Language Models|Natural Language Processing'),
  p('Empirical Analysis of Mixed Precision Training', 'AI|Research', 'FP32 versus Automatic Mixed Precision with a custom ResNet for BloodMNIST medical image classification.', 'Python|PyTorch|ResNet|BloodMNIST|NumPy|scikit-learn|Matplotlib', 'Memory and training-time comparison|Macro F1-score and precision|Classification error analysis', 'BloodMNIST|ResNet|FP32 / AMP|Evaluation', 'emperical-analysis', 'Machine Learning|Deep Learning|Computer Vision|Model Evaluation'),
  p('Drisya Raksha: Wildlife Detection', 'AI', 'Explores automated animal detection with YOLOv8 and a wildlife image dataset.', 'Python|YOLOv8|Ultralytics|Roboflow', 'Wildlife dataset preparation|Model training|Detection and evaluation', 'Images|Dataset prep|YOLOv8|Detections', undefined, 'Machine Learning|Deep Learning|Computer Vision'),
  p('Robot Teacher', 'AI|Web', 'Interactive educational application delivering structured programming lessons and supporting learner interaction.', 'Python|FastAPI|WebSockets|HTML|CSS|JavaScript', 'Interactive lesson delivery|Real-time interruption handling|Modular application design', 'Learner|WebSocket|FastAPI|Lesson', 'Robot-Teacher', 'Natural Language Processing'),
  p('Eco Metrics', 'Web', 'Sustainability assessment with carbon footprint calculations, water usage estimation and scoring.', 'Python|Flask|HTML|CSS|JavaScript|Docker|Gunicorn', 'Carbon and water estimators|Sustainability index and dashboard|REST endpoints and calculation history', 'Inputs|Flask API|Scoring|Dashboard', 'eco-metrics', 'REST APIs'),
  p('Share-A-Bite', 'Software', 'Food sharing that connects people who have surplus food with people who need it.', 'Java|Java Swing|MySQL', 'Food listing and user management|Reservations and notifications|Database integration', 'Donor|Listing|Reservation|Recipient', 'Share-A-Bite', 'SQL'),
  p('Guess Mate', 'Web', 'Answer questions and the game tries to identify a real or fictional character.', 'React|TypeScript|Tailwind CSS|Vite', 'Interactive guessing experience|Responsive React interface', 'Question|Answer|Narrow down|Guess', 'Guessmate-who-genius-mind', 'React.js|JavaScript'),
  p('Boldwear', 'Web', 'E-commerce frontend with product listings, detail pages, cart and checkout.', 'HTML|CSS|JavaScript|jQuery|REST APIs', 'Image galleries|Cart stored in LocalStorage|REST API integration', 'Products|Details|Cart|Checkout', 'Boldwear'),
]
export const uses = (skill: string) => {
  const names = [skill, skill.replace(/[35]$/, '')]
  return projects.filter(x => [...x.stack, ...x.tags].some(t => names.includes(t)))
}
export const skills: [string, string[]][] = [
  ['Languages', list('Python|Java|C|C++|JavaScript|SQL')],
  ['AI and machine learning', list('Machine Learning|Deep Learning|Natural Language Processing|Computer Vision|Generative AI|Large Language Models|Model Evaluation|PyTorch|TensorFlow')],
  ['Frontend', list('React.js|HTML5|CSS3|JavaScript|Tailwind CSS')],
  ['Backend', list('Flask|FastAPI|Spring Boot|REST APIs|WebSockets|Node.js|Express.js')],
  ['Databases', list('MySQL|MongoDB|Firebase')],
  ['Tools', list('Git|GitHub|Docker|VS Code|Google Colab|Linux')],
]
export const experience = [
  { role: 'ML Intern', org: 'Archeon Labs', when: 'July 2025 – October 2025', points: ['Developed and debugged Python-based machine learning pipelines covering data preprocessing, model training and result evaluation for real-world applications.', 'Collaborated through iterative development cycles to improve model performance, reliability and solution quality.'] },
  { role: 'Software Engineer, Team Member', org: 'Robot Teacher (in-house project)', when: 'February 2025 – Present', points: ['Engineered an AI-powered learning assistant using NLP and deep learning to deliver personalised and adaptive educational content.', 'Implemented interactive learning features and automated assessment logic within a modular content-delivery system.'] },
  { role: 'Technical Team Member', org: 'IEEE GRSS Club', when: 'September 2024 – December 2025', points: ['Developed and supported technical projects while collaborating with peers to organise workshops and technical events.', 'Applied emerging AI, ML and remote sensing technologies across technical activities and projects.'] },
]
export const education = [
  ['B.Tech, Computer Science (AI & ML)', 'SRM Institute of Science and Technology', '2023 – 2027', 'CGPA 8.88'],
  ['Intermediate, MPC', 'Sri Chaitanya Junior College', '2021 – 2023', '90.3%'],
  ['Class 10', 'Sri Chaitanya School', '2020 – 2021', '100%'],
]
// Add url to a certificate to make it a link
export const certs: { name: string; url?: string }[] = list('Google AI Essentials (Coursera)|Oracle Cloud Infrastructure 2024 Data Certified Foundations Associate|MathWorks Machine Learning Onramp|Red Hat container certification').map(name => ({ name }))
export const research = list('Generative AI and Large Language Models|Neuro-Symbolic AI|Explainable AI|Computer Vision|Efficient Machine Learning|Knowledge Graphs|Retrieval-Augmented Generation|Adaptive and Intelligent Learning Systems')
