"use strict";
// Both languages are bundled: switching also works offline and from index.html.
const translations = {
  "description": {
    "it": "Pietro Marvulli, AI Engineer e dottorando in Autonomous Systems al Politecnico di Bari. Deep learning, computer vision e intelligenza artificiale per la medicina.",
    "en": "Pietro Marvulli, AI Engineer and PhD researcher in Autonomous Systems at Politecnico di Bari. Deep learning, computer vision and artificial intelligence for medicine."
  },
  "ogDescription": {
    "it": "Machine learning, computer vision e AI per la medicina. Esperienze, progetti e pubblicazioni.",
    "en": "Machine learning, computer vision and AI for medicine. Experience, projects and publications."
  },
  "skip": {
    "it": "Vai al contenuto",
    "en": "Skip to content"
  },
  "navLabel": {
    "it": "Navigazione principale",
    "en": "Main navigation"
  },
  "location": {
    "it": "Bari, Italia",
    "en": "Bari, Italy"
  },
  "about": {
    "it": "Profilo",
    "en": "About"
  },
  "experience": {
    "it": "Esperienza",
    "en": "Experience"
  },
  "publications": {
    "it": "Pubblicazioni",
    "en": "Publications"
  },
  "contact": {
    "it": "Contatti",
    "en": "Contact"
  },
  "photoAlt": {
    "it": "Segnaposto per la foto di Pietro Marvulli",
    "en": "Placeholder for a photo of Pietro Marvulli"
  },
  "photo": {
    "it": "Spazio per la foto",
    "en": "Photo placeholder"
  },
  "hello": {
    "it": "Ciao, sono",
    "en": "Hi, I'm"
  },
  "lead": {
    "it": "Sviluppo modelli di intelligenza artificiale per la medicina, dalla ricerca all\u2019applicazione clinica. Mi occupo di deep learning, computer vision e predizione multimodale.",
    "en": "I develop AI models for medicine, from research to clinical applications. My work focuses on deep learning, computer vision and multimodal prediction."
  },
  "researchLabel": {
    "it": "Aree di ricerca",
    "en": "Research areas"
  },
  "cv": {
    "it": "Scarica il CV",
    "en": "Download CV (Italian)"
  },
  "emailLabel": {
    "it": "Invia una email",
    "en": "Send an email"
  },
  "intro": {
    "it": "Sono un",
    "en": "I'm an"
  },
  "role": {
    "it": "AI Engineer e dottorando in Autonomous Systems al Politecnico di Bari",
    "en": "AI Engineer and PhD researcher in Autonomous Systems at Politecnico di Bari"
  },
  "profile1": {
    "it": ", con una specializzazione in machine learning e deep learning per l\u2019analisi di dati medicali. Sviluppo, valuto e confronto modelli di computer vision e predizione multimodale, integrandoli in contesti clinici reali, sia in tempo reale sia offline.",
    "en": ", specializing in machine learning and deep learning for medical data analysis. I develop, evaluate and benchmark computer vision and multimodal prediction models, integrating them into real clinical settings for both real-time and offline use."
  },
  "profile2": {
    "it": "La mia esperienza di ricerca comprende un periodo al",
    "en": "My research experience includes a visiting period at the"
  },
  "nki": {
    "it": "Netherlands Cancer Institute di Amsterdam",
    "en": "Netherlands Cancer Institute in Amsterdam"
  },
  "profile3": {
    "it": ", dedicato alla segmentazione vascolare su ecografie intraoperatorie. Lavoro con Python e PyTorch, training e inferenza su GPU e strumenti per rendere gli esperimenti tracciabili e confrontabili.",
    "en": ", working on vascular segmentation in intraoperative ultrasound. I use Python and PyTorch, GPU training and inference, and tools for tracking and comparing experiments."
  },
  "bariOrg": {
    "it": "Politecnico di Bari \u00b7 Bari, Italia",
    "en": "Politecnico di Bari | Bari, Italy"
  },
  "phdDate": {
    "it": "Nov 2023 \u2013 oggi",
    "en": "Nov 2023 - present"
  },
  "phdRole": {
    "it": "Dottorando di ricerca \u00b7 Autonomous Systems",
    "en": "PhD Researcher | Autonomous Systems"
  },
  "phd1": {
    "it": "Sviluppo, addestramento e valutazione di modelli AI per l\u2019analisi di dati medicali: classificazione, object detection e segmentazione.",
    "en": "Development, training and evaluation of AI models for medical data analysis: classification, object detection and segmentation."
  },
  "phd2": {
    "it": "Benchmarking con metriche quantitative e test statistici in progetti di ricerca multidisciplinari.",
    "en": "Model benchmarking using quantitative metrics and statistical tests in multidisciplinary research projects."
  },
  "nkiOrg": {
    "it": "Netherlands Cancer Institute \u00b7 Amsterdam, Paesi Bassi",
    "en": "Netherlands Cancer Institute | Amsterdam, Netherlands"
  },
  "nkiDate": {
    "it": "Set 2025 \u2013 Mar 2026",
    "en": "Sep 2025 - Mar 2026"
  },
  "nki1": {
    "it": "Sviluppo di metodi deep learning per la segmentazione vascolare in tempo reale su ecografie intraoperatorie acquisite in un contesto clinico reale.",
    "en": "Development of deep learning methods for real-time vascular segmentation in intraoperative ultrasound acquired in a real clinical setting."
  },
  "nki2": {
    "it": "Integrazione della segmentazione in workflow di ricostruzione ecografica tracciata e valutazione dei modelli anatomici ottenuti.",
    "en": "Integration of segmentation into tracked ultrasound reconstruction workflows and evaluation of the resulting anatomical models."
  },
  "comauOrg": {
    "it": "Politecnico di Bari \u00b7 Collaborazione COMAU",
    "en": "Politecnico di Bari | COMAU collaboration"
  },
  "comauDate": {
    "it": "Giu 2023 \u2013 Ott 2023",
    "en": "Jun 2023 - Oct 2023"
  },
  "comauRole": {
    "it": "Borsa di ricerca \u00b7 IIoT e architetture cloud",
    "en": "Research Fellowship | IIoT and Cloud Architectures"
  },
  "comauDescription": {
    "it": "Ricerca in un progetto universit\u00e0\u2013industria su Industrial Internet of Things e architetture cloud a supporto di servizi SaaS cloud-native.",
    "en": "Research in a university-industry project on Industrial Internet of Things and cloud architectures supporting cloud-native SaaS services."
  },
  "education": {
    "it": "Formazione",
    "en": "Education"
  },
  "phdEducationDate": {
    "it": "Nov 2023 \u2013 Gen 2027 (previsto)",
    "en": "Nov 2023 - Jan 2027 (expected)"
  },
  "phdDegree": {
    "it": "Dottorato in Autonomous Systems",
    "en": "PhD in Autonomous Systems"
  },
  "phdDescription": {
    "it": "Ricerca in intelligenza artificiale, machine learning e applicazioni medicali.",
    "en": "Research in artificial intelligence, machine learning and medical applications."
  },
  "masters": {
    "it": "Laurea magistrale in Ingegneria dei Sistemi Medicali",
    "en": "MSc in Medical Systems Engineering"
  },
  "honors": {
    "it": "110/110 e lode.",
    "en": "110/110 with honors."
  },
  "bachelors": {
    "it": "Laurea triennale in Ingegneria dei Sistemi Medicali",
    "en": "BSc in Medical Systems Engineering"
  },
  "international": {
    "it": "Esperienza internazionale",
    "en": "International Experience"
  },
  "qualification": {
    "it": "Abilitazione professionale",
    "en": "Professional Qualification"
  },
  "qualificationDescription": {
    "it": "Ingegnere dell\u2019Informazione, Sezione A \u00b7 Esame di Stato, dicembre 2023.",
    "en": "Licensed Information Engineer, Section A | Italian State Examination, December 2023."
  },
  "skills": {
    "it": "Competenze",
    "en": "Skills"
  },
  "gpu": {
    "it": "Training e inferenza GPU",
    "en": "GPU Training and Inference"
  },
  "programming": {
    "it": "Programmazione & Dati",
    "en": "Programming & Data"
  },
  "development": {
    "it": "Sviluppo & Esperimenti",
    "en": "Development & Experiments"
  },
  "languages": {
    "it": "Lingue",
    "en": "Languages"
  },
  "italian": {
    "it": "Italiano",
    "en": "Italian"
  },
  "native": {
    "it": "Madrelingua",
    "en": "Native"
  },
  "english": {
    "it": "Inglese",
    "en": "English"
  },
  "spanish": {
    "it": "Spagnolo",
    "en": "Spanish"
  },
  "projects": {
    "it": "Progetti di ricerca",
    "en": "Research Projects"
  },
  "github": {
    "it": "Profilo GitHub",
    "en": "GitHub Profile"
  },
  "vascular": {
    "it": "Segmentazione vascolare in tempo reale",
    "en": "Real-Time Vascular Segmentation"
  },
  "vascularDescription": {
    "it": "Modelli deep learning su ecografie intraoperatorie acquisite in un contesto clinico reale, integrati in workflow di ricostruzione ecografica tracciata.",
    "en": "Deep learning models for intraoperative ultrasound acquired in a real clinical setting, integrated into tracked ultrasound reconstruction workflows."
  },
  "multimodal": {
    "it": "Modellazione predittiva multimodale",
    "en": "Multimodal Predictive Modeling"
  },
  "multimodalDescription": {
    "it": "Integrazione di dati clinici, radiomici e caratteristiche delle immagini per la predizione terapeutica.",
    "en": "Integration of clinical data, radiomics and image features to predict treatment response."
  },
  "ct": {
    "it": "Riduzione degli artefatti CT",
    "en": "CT Metal Artifact Reduction"
  },
  "ctDescription": {
    "it": "Applicazione di reti generative avversarie alla riduzione degli artefatti metallici nelle immagini CT.",
    "en": "Application of generative adversarial networks to reduce metal artifacts in CT images."
  },
  "surgery": {
    "it": "Segmentazione in chirurgia robot-assistita",
    "en": "Segmentation in Robot-Assisted Surgery"
  },
  "surgeryDescription": {
    "it": "Valutazione di Transformer e reti convoluzionali per la segmentazione semantica di video per la chirurgia robotica.",
    "en": "Evaluation of Transformers and convolutional networks for semantic segmentation of robotic surgery videos."
  },
  "survival": {
    "it": "Analisi di sopravvivenza",
    "en": "Survival Analysis"
  },
  "survivalDescription": {
    "it": "Utilizzo di Explainable AI per il confronto tra modelli di sopravvivenza in ambito sanitario.",
    "en": "Using Explainable AI to compare survival models in healthcare."
  },
  "kidney": {
    "it": "Segmentazione renale e bioinformatica",
    "en": "Kidney Segmentation and Bioinformatics"
  },
  "kidneyDescription": {
    "it": "Modelli supervisionati per la segmentazione automatica del parenchima renale ed elaborazione di dati bioinformatici e clinici con Python e MATLAB.",
    "en": "Supervised models for automatic renal parenchyma segmentation and processing of bioinformatics and clinical data with Python and MATLAB."
  },
  "contactTitle": {
    "it": "Parliamo di ricerca e intelligenza artificiale.",
    "en": "Let's talk about research and AI."
  },
  "contactDescription": {
    "it": "Per contatti professionali e collaborazioni in AI, computer vision e applicazioni medicali.",
    "en": "For professional inquiries and collaborations in AI, computer vision and medical applications."
  },
  "contactLocation": {
    "it": "Bari, Italia \u00b7",
    "en": "Bari, Italy |"
  },
  "write": {
    "it": "Scrivimi",
    "en": "Get in touch"
  },
  "top": {
    "it": "Torna all\u2019inizio",
    "en": "Back to top"
  }
};
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const languageToggle = document.getElementById('languageToggle');
let language = 'it';
try {
  const savedLanguage = localStorage.getItem('language');
  if (savedLanguage === 'en' || savedLanguage === 'it') language = savedLanguage;
} catch (_) { /* The controls also work when browser storage is unavailable. */ }

function updateThemeButton() {
  const light = root.classList.contains('light');
  const nextTheme = language === 'en'
    ? (light ? 'Dark theme' : 'Light theme')
    : (light ? 'Tema scuro' : 'Tema chiaro');
  toggle.setAttribute('aria-pressed', String(light));
  toggle.setAttribute('aria-label', language === 'en'
    ? (light ? 'Switch to dark theme' : 'Switch to light theme')
    : (light ? 'Attiva tema scuro' : 'Attiva tema chiaro'));
  themeLabel.textContent = nextTheme;
}

function applyLanguage(nextLanguage, announce = false) {
  language = nextLanguage === 'en' ? 'en' : 'it';
  root.lang = language;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = translations[element.dataset.i18n][language];
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(element => {
    const [attribute, key] = element.dataset.i18nAttr.split(':');
    element.setAttribute(attribute, translations[key][language]);
  });
  languageToggle.setAttribute('aria-checked', String(language === 'en'));
  languageToggle.setAttribute('aria-label', language === 'en' ? 'English language' : 'Lingua inglese');
  languageToggle.title = language === 'en' ? 'Switch to Italian' : "Passa all'inglese";
  updateThemeButton();
  if (announce) {
    document.getElementById('languageStatus').textContent = language === 'en' ? 'Language: English' : 'Lingua: italiano';
  }
}

function selectLanguage(nextLanguage) {
  applyLanguage(nextLanguage, true);
  try { localStorage.setItem('language', language); } catch (_) { /* Keep switching without persistence. */ }
}
languageToggle.addEventListener('click', () => {
  selectLanguage(language === 'it' ? 'en' : 'it');
});
languageToggle.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    if (!event.repeat) selectLanguage(language === 'it' ? 'en' : 'it');
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    selectLanguage(event.key === 'ArrowRight' ? 'en' : 'it');
  }
});
toggle.addEventListener('click', () => {
  root.classList.toggle('light');
  try { localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark'); } catch (_) { /* Keep switching without persistence. */ }
  updateThemeButton();
});
applyLanguage(language);
languageToggle.hidden = false;
document.getElementById('year').textContent = String(new Date().getFullYear());
