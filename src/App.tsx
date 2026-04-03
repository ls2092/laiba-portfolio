import React, { useState } from 'react';

// --- TYPES & INTERFACES ---
interface PortfolioData {
  personal: {
    name: string;
    role: string;
    location: string;
    email: string;
    summary: string;
    cvSource: string; // <-- Added CV Source
    socials: { github: string; linkedin: string; phone: string; locationLink: string };
    techClubPresidency: {
      details: string;
      images: string[];
    };
  };
  skills: {
    programming: string[];
    web: string[];
    databases: string[];
  };
  education: Array<{ institution: string; degree: string; date: string; grade?: string }>;
  experience: Array<{ title: string; company: string; date: string; description: string }>;
  projects: Array<{ title: string; description: string; githubLink: string; videoSource?: string }>;
  certifications: Array<{ title: string; institution: string; date: string; pdfSource: string }>;
  accomplishments: Array<{ title: string; details: string }>;
}

// --- PORTFOLIO DATA (Data and filenames preserved) ---
const portfolioData: PortfolioData = {
  personal: {
    name: "Laiba Shehzad",
    role: "Computer Science (AI) Student",
    location: "Dubai, UAE",
    email: "shehzadlaiba028@gmail.com",
    summary: "Final year Computer Science (AI) student and President of the Heriot-Watt Tech Society. I have a proven track record of developing machine learning models and full-stack applications. Proficient in Python, C, and modern web technologies, specializing in leveraging deep learning, computer vision, and predictive analytics to solve complex problems.",
    cvSource: "/Laiba Shehzad_CV.pdf", // <--- Make sure this file is in your public folder
    socials: {
      github: "https://github.com/ls2092",
      linkedin: "https://www.linkedin.com/in/laiba-shehzad20", 
      phone: "+971 585976219",
      locationLink: "https://www.google.com/maps/dir/Dubai/DAMAC+Hills+Dubai/data=!4m2!4m1!3e0?ved=1t:153865&ictx=111" 
    },
    techClubPresidency: {
      details: "As President of the Heriot-Watt Tech Society, I spearheaded multiple initiatives to foster a vibrant technical community. I successfully conducted a range of events, including highly competitive hackathons, insightful field visits to leading tech companies, and engaging panel discussions with industry experts.",
      images: ["/Hack1.jpeg", "/Hack2.jpeg", "/Hack3.jpeg", "/Hack4.jpeg", "/Hack5.jpeg", "/Hack6.jpeg"] 
    }
  },
  skills: {
    programming: ["Python", "C", "Java", "OCaml"],
    web: ["HTML", "CSS", "React", "TypeScript", "JavaScript", "FastAPI"],
    databases: ["MySQL", "MongoDB"]
  },
  education: [
    {
      institution: "Heriot-Watt University (Dubai)",
      degree: "BSc (Hons) Computer Science (AI)",
      date: "09/2023 - Current"
    },
    {
      institution: "Lahore College of Arts and Sciences (Lahore, Pakistan)",
      degree: "A-Levels",
      date: "2021 - 2023",
      grade: "3A"
    },
    {
      institution: "Lahore College of Arts and Sciences (Lahore, Pakistan)",
      degree: "O-Levels",
      date: "2019 - 2021",
      grade: "8A*"
    }
  ],
  experience: [
    {
      title: "Teaching Assistant",
      company: "Heriot-Watt University",
      date: "08/2025 - Current",
      description: "Facilitated lab sessions and provided dedicated academic support for core CS modules, including AI, Data Structures & Algorithms, and Software Development."
    },
    {
      title: "ML Intern",
      company: "Elevvo Pathways",
      date: "07/2025 - 08/2025",
      description: "Developed and trained ML models including a movie recommendation system, student score predictor, sales forecasting, and traffic sign recognition."
    },
    {
      title: "AI Intern",
      company: "Code Alpha",
      date: "04/2024 - 07/2024",
      description: "Developed a language translation tool, FAQ chatbot, and an AI-powered music generation system."
    }
  ],
  projects: [
    {
      title: "Sentiment-Augmented Stock Prediction",
      description: "Designing a hybrid forecasting system combining traditional OHLCV financial data with sentiment analysis from news and social media. Implementing CNN and LSTM architectures to predict short-term price movements.",
      githubLink: "https://github.com/ls2092/Stock-Price-Prediction",
      videoSource: "/stock-prediction-demo.mp4" 
    },
    {
      title: "Multimodal Car Analytics",
      description: "Developed an ML system to predict used car resale prices and classify visual features using Linear Regression, XGBoost, Random Forest, and CNNs.",
      githubLink: "https://github.com/JCherry101/DMML-GROUP_12"
    },
    {
      title: "ANN and PSO for Concrete Strength Prediction",
      description: "Engineered a hybrid optimization system from scratch in Python, integrating an Artificial Neural Network (ANN) with Particle Swarm Optimization (PSO) to dynamically tune weights and biases.",
      githubLink: "https://github.com/ls2092/BIC-Coursework"
    },
    {
      title: "Smart Home Energy & Device Management",
      description: "Developed a web-based platform using FastAPI, TypeScript, and MongoDB to monitor energy consumption and control smart devices.",
      githubLink: "https://github.com/GauravHw2028/f29pdfinal",
      videoSource: "/smarthome-demo.mp4" 
    }
  ],
  certifications: [
    {
      title: "Artificial Intelligence Course",
      institution: "IBM SkillsBuild",
      date: "2025",
      pdfSource: "/IBMDesign20250412-27-dutu9x.pdf" 
    },
    {
      title: "English for Career Development",
      institution: "University of Pennsylvania",
      date: "2023",
      pdfSource: "/Coursera English.pdf"
    },
    {
      title: "Brand Management: Aligning Business, Brand and Behaviour",
      institution: "University of London",
      date: "2023",
      pdfSource: "/Coursera Brand.pdf"
    }
  ],
  accomplishments: [
    {
      title: "Deputy Principal’s Award for Academic Excellence",
      details: "Third Year"
    },
    {
      title: "Deputy Principal’s Award for Academic Excellence",
      details: "Second Year"
    },
    {
      title: "Excellence Award (across all subjects)",
      details: "O-Levels"
    },
    {
      title: "Excellence Award (across all subjects)",
      details: "A-Levels"
    }
  ]
};

// --- HELPER COMPONENTS ---

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="text-2xl font-bold text-[#ffc107] mb-8 flex items-center">
    {title}
  </h2>
);

const Badge = ({ text }: { text: string }) => (
  <span className="px-3 py-1.5 bg-[#1a1a1a] text-slate-300 rounded-lg text-sm font-medium border border-[#333] shadow-sm transition hover:bg-[#ffc107] hover:text-black">
    {text}
  </span>
);

const CardContainer = ({ children, extraClasses = "" }: { children: React.ReactNode, extraClasses?: string }) => (
  <div className={`bg-[#0a0a0a] p-6 rounded-2xl shadow-lg border border-[#222] hover:border-[#ffc107]/50 transition-colors duration-300 ${extraClasses}`}>
    {children}
  </div>
);

// --- SIDEBAR COMPONENTS ---

const ProfileCard = () => (
  <CardContainer extraClasses="text-center space-y-4">
    <div className="w-24 h-24 bg-[#1a1a1a] rounded-2xl flex items-center justify-center text-3xl font-bold border border-[#333] mx-auto overflow-hidden">
      <img src="/image.png" alt="Laiba Shehzad" className="w-full h-full object-cover" />
    </div>
    <h2 className="text-xl font-bold text-white">{portfolioData.personal.name}</h2>
    <p className="text-slate-400 text-sm">{portfolioData.personal.role}</p>
    
    {/* DOWNLOAD CV BUTTON */}
    <div className="pt-2">
      <a 
        href={portfolioData.personal.cvSource} 
        download="Laiba_Shehzad_CV.pdf"
        className="flex items-center justify-center w-full bg-[#ffc107] hover:bg-white text-black font-bold py-2.5 px-4 rounded-xl transition-colors duration-300"
      >
        <span className="mr-2">📄</span> Download CV
      </a>
    </div>
  </CardContainer>
);

const ContactSocialBlock = () => (
  <CardContainer>
    <ul className="space-y-3 text-sm text-slate-300">
      <li className="flex items-center"><span className="text-[#ffc107] w-6">📞</span>{portfolioData.personal.socials.phone}</li>
      <li className="flex items-center"><span className="text-[#ffc107] w-6">📍</span><a href={portfolioData.personal.socials.locationLink} target="_blank" rel="noopener noreferrer" className="hover:text-white truncate">{portfolioData.personal.location}</a></li>
      <li className="flex items-center"><span className="text-[#ffc107] w-6">✉️</span><a href={`mailto:${portfolioData.personal.email}`} className="hover:text-white truncate">shehzadlaiba028</a></li>
    </ul>
    <div className="flex justify-center space-x-6 pt-5 border-t border-[#222] mt-5 text-xl">
        <a href={portfolioData.personal.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffc107] transition-colors">🐙</a>
        <a href={portfolioData.personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffc107] transition-colors">🔗</a>
    </div>
  </CardContainer>
);

const SideNav = ({ closeSidebar }: { closeSidebar: () => void }) => (
  <CardContainer>
    <nav className="space-y-2">
      {['About', 'Education', 'Experience', 'Projects', 'Skills', 'Certifications', 'Accomplishments', 'Tech_Club'].map((item) => (
        <a 
          key={item} 
          href={`#${item.toLowerCase()}`}
          onClick={closeSidebar}
          className="text-slate-400 hover:text-white hover:bg-[#1a1a1a] px-4 py-2.5 rounded-lg transition-all text-sm font-medium flex items-center group"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#444] mr-3 group-hover:bg-[#ffc107] transition-colors"></span>
          {item.replace('_', ' ')}
        </a>
      ))}
    </nav>
  </CardContainer>
);

export default function PortfolioApp() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-black text-slate-300 font-sans selection:bg-[#ffc107]/30 selection:text-white">
      
      {/* MOBILE HAMBURGER BUTTON */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
        className="lg:hidden fixed top-4 right-4 z-50 p-3 bg-[#111] rounded-xl border border-[#333] text-white shadow-lg"
      >
        三
      </button>

      {/* MOBILE OVERLAY */}
      {isSidebarOpen && (
        <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/80 z-30 lg:hidden" />
      )}

      {/* FIXED/STICKY SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-black border-r border-[#1a1a1a] p-6 overflow-y-auto transition-transform duration-300 custom-scrollbar
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0 lg:static lg:sticky lg:top-0 lg:h-screen lg:w-80 lg:shrink-0 space-y-6`}
      >
        <ProfileCard />
        <ContactSocialBlock />
        <SideNav closeSidebar={() => setIsSidebarOpen(false)} />
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 lg:p-12 max-w-5xl mx-auto space-y-20 w-full overflow-x-hidden">
        
        <section id="about" className="scroll-mt-12">
          <SectionTitle title="Summary" />
          <CardContainer>
            <p className="text-md leading-relaxed text-slate-300">
                {portfolioData.personal.summary}
            </p>
          </CardContainer>
        </section>

        <section id="education" className="scroll-mt-12">
          <SectionTitle title="Education" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.education.map((edu, idx) => (
              <CardContainer key={idx} extraClasses="flex flex-col h-full border-t-2 border-[#ffc107]">
                  <span className="text-[#ffc107] text-sm font-semibold mb-2">{edu.date}</span>
                  <h3 className="text-lg font-bold mb-1 text-white flex-1">{edu.degree}</h3>
                  <p className="text-slate-400 text-sm mb-3">{edu.institution}</p>
                  {edu.grade && (
                    <div className="text-xs font-bold bg-[#1a1a1a] border border-[#333] px-3 py-1 rounded-full w-fit">
                      Grade: {edu.grade}
                    </div>
                  )}
              </CardContainer>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-12">
          <SectionTitle title="Professional Experience" />
          <div className="space-y-6">
            {portfolioData.experience.map((job, idx) => (
              <CardContainer key={idx}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-2">
                  <h3 className="text-xl font-bold text-white">{job.title}</h3>
                  <span className="text-xs font-bold text-black bg-[#ffc107] px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">{job.date}</span>
                </div>
                <p className="text-sm font-semibold text-slate-400 mb-3">{job.company}</p>
                <p className="text-slate-300 text-sm leading-relaxed">{job.description}</p>
              </CardContainer>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-12">
          <SectionTitle title="Featured Projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.projects.map((project, idx) => (
              <CardContainer key={idx} extraClasses="flex flex-col h-full">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>
                
                {project.videoSource && (
                    <div className="mt-6">
                        <video className="w-full h-auto rounded-lg border border-[#222]" controls src={project.videoSource} />
                    </div>
                )}

                <div className="mt-6 pt-4 border-t border-[#222]">
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-[#ffc107] text-sm font-bold hover:underline flex items-center">
                    View Details <span className="ml-1">→</span>
                  </a>
                </div>
              </CardContainer>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-12">
          <SectionTitle title="Technical Arsenal" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CardContainer>
              <h3 className="text-md font-bold text-white mb-4">Programming & AI</h3>
              <div className="flex flex-wrap gap-2">
                {portfolioData.skills.programming.map(s => <Badge key={s} text={s} />)}
              </div>
            </CardContainer>
            <CardContainer>
              <h3 className="text-md font-bold text-white mb-4">Web & Databases</h3>
              <div className="flex flex-wrap gap-2">
                {[...portfolioData.skills.web, ...portfolioData.skills.databases].map(s => <Badge key={s} text={s} />)}
              </div>
            </CardContainer>
          </div>
        </section>

        <section id="certifications" className="scroll-mt-12">
          <SectionTitle title="Certifications" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.certifications.map((cert, idx) => (
              <CardContainer key={idx} extraClasses="flex flex-col h-full items-center text-center">
                  <div className="w-12 h-12 bg-[#1a1a1a] text-[#ffc107] rounded-full flex items-center justify-center text-2xl mb-4 border border-[#333]">📜</div>
                  <h3 className="text-md font-bold mb-1 text-white">{cert.title}</h3>
                  <p className="text-slate-400 text-xs mb-1">{cert.institution}</p>
                  <span className="text-[#ffc107] text-xs font-semibold mb-4">{cert.date}</span>
                  
                  <a href={cert.pdfSource} target="_blank" rel="noopener noreferrer" className="mt-auto w-full bg-[#1a1a1a] hover:bg-[#ffc107] hover:text-black text-white text-sm font-bold py-2 rounded-lg transition-colors border border-[#333] hover:border-[#ffc107]">
                     View PDF
                  </a>
              </CardContainer>
            ))}
          </div>
        </section>

        <section id="accomplishments" className="scroll-mt-12">
          <SectionTitle title="Accomplishments" />
          <CardContainer>
            <ul className="space-y-4">
                {portfolioData.accomplishments.map((award, idx) => (
                    <li key={idx} className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 border-b border-[#222] pb-3 last:border-0 last:pb-0">
                        <span className="text-[#ffc107] text-lg sm:mr-2">🏆</span>
                        <h4 className="text-md font-bold text-white">{award.title}</h4>
                        <span className="text-slate-400 text-sm sm:before:content-['-'] sm:before:mr-2">{award.details}</span>
                    </li>
                ))}
            </ul>
          </CardContainer>
        </section>

        <section id="tech_club" className="scroll-mt-12 pb-20">
          <SectionTitle title="Heriot-Watt Tech Society" />
          <CardContainer extraClasses="space-y-6">
            <p className="text-sm leading-relaxed text-slate-300">
                {portfolioData.personal.techClubPresidency.details}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {portfolioData.personal.techClubPresidency.images.map((img, idx) => (
                    <div key={idx} className="aspect-video bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#333]">
                        <img src={img} alt="Tech Society Event" className="w-full h-full object-cover" />
                    </div>
                ))}
            </div>
          </CardContainer>
        </section>

      </main>
    </div>
  );
}