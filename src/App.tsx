import { motion, useScroll, useTransform } from "motion/react";
import { Github, Linkedin, Instagram, Facebook, Youtube, ExternalLink, Mail, MapPin, Phone, Briefcase, GraduationCap, Code, Rocket } from "lucide-react";
import { useRef } from "react";

const EXPERIENCES = [
  {
    title: "Founder & CEO",
    company: "SanskaraAi",
    date: "Feb 2025 - Present",
    desc: "Bootstrapped an AI-powered event planning platform, spearheading product vision, technical architecture, and go-to-market strategy.",
    color: "bg-[#FF00FF]"
  },
  {
    title: "Member of Technical Staff (AI RIC)",
    company: "Mavenir",
    date: "July 2023 - July 2025",
    desc: "Engineered an Enterprise Data Assistant (EDA) from scratch using local LLMs (Ollama) and RAG. Architected end-to-end ML training automation pipelines.",
    color: "bg-[#00FFFF]"
  },
  {
    title: "Founder",
    company: "FOLD'D",
    date: "July 2025 - Dec 2025",
    desc: "Launched and operated a QSR startup, independently managing end-to-end business operations, marketing, and P&L to profitability before successfully exiting.",
    color: "bg-[#00FF00]"
  },
  {
    title: "McKinsey Forward Fellow",
    company: "McKinsey & Company",
    date: "Sept 2025 - Dec 2025",
    desc: "Selected for a highly competitive global leadership program focusing heavily on strategic problem-solving and digital transformation.",
    color: "bg-[#FF6321]"
  },
  {
    title: "Graduate Engineering Trainee",
    company: "Mavenir",
    date: "Jan 2023 - July 2023",
    desc: "Slashed legacy data extraction and ETL execution time from 45 minutes to under 1 minute by building a custom automated VBA and Python pipeline.",
    color: "bg-[#FFFF00]"
  }
];

const PROJECTS = [
  {
    title: "Enterprise Ad-Tech MLOps Pipeline",
    tech: "PySpark, Ray, MLflow, FastAPI",
    desc: "Architected a distributed ML pipeline for Click-Through Rate (CTR) prediction, specifically tailored to handle high-velocity demands."
  },
  {
    title: "Real-Time Fraud Detection Engine",
    tech: "Kafka, FastAPI, Redis, Scikit-Learn",
    desc: "Designed a low-latency streaming data architecture to continuously process live event streams and detect anomalous behavior on the fly."
  },
  {
    title: "Edge AI Anomaly Engine",
    tech: "Rust, ONNX Runtime, Quantized SLMs",
    desc: "Built a zero-latency, highly concurrent multi-modal anomaly detection engine entirely in Rust."
  },
  {
    title: "LSTM Time Series Forecasting",
    tech: "Python, TensorFlow/Keras",
    desc: "Developed and trained an LSTM model for time series prediction, implementing preprocessing, training, and evaluation."
  }
];

const SKILLS = [
  "PySpark", "Ray", "Kafka", "MLflow", "FastAPI", "Redis", "Docker", "Kubernetes",
  "XGBoost", "PyTorch", "TensorFlow", "Scikit-Learn", "ONNX", "RL",
  "LLMs", "RAG", "CrewAI", "LlamaIndex", "Gradio", "Prompt Engineering",
  "Pandas", "NumPy", "Python", "SQL", "Rust", "Bash"
];

const SOCIALS = [
  { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/hruthiksunder/", color: "hover:bg-[#0077B5]" },
  { icon: <Github size={24} />, href: "https://github.com/Sunder2002", color: "hover:bg-[#333]" },
  { icon: <Instagram size={24} />, href: "https://www.instagram.com/manic_psycho_143/", color: "hover:bg-[#E1306C]" },
  { icon: <Youtube size={24} />, href: "https://www.youtube.com/@SUNDERvsMe/", color: "hover:bg-[#FF0000]" },
  { icon: <Facebook size={24} />, href: "https://www.facebook.com/hruthik.sunder/", color: "hover:bg-[#1877F2]" },
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-yellow-400 selection:text-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center p-8 border-b-8 border-white overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0 opacity-20"
          style={{ y }}
        >
          <div className="absolute top-20 left-20 w-64 h-64 bg-[#FF00FF] rounded-full mix-blend-screen filter blur-[100px] animate-pulse" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#00FFFF] rounded-full mix-blend-screen filter blur-[100px] animate-pulse delay-1000" />
        </motion.div>

        <div className="z-10 text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5, duration: 1 }}
            className="inline-block mb-6 px-6 py-2 bg-yellow-400 text-black font-bold uppercase tracking-widest rounded-full transform -rotate-2 border-4 border-black"
          >
            Hello, World! I am
          </motion.div>
          
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            className="text-7xl md:text-[12vw] font-black leading-none tracking-tighter uppercase mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#00FFFF] via-[#FF00FF] to-[#00FF00]"
          >
            Hruthik
            <br />
            Sai Soma
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-3xl font-mono text-gray-300 max-w-3xl mx-auto mt-8"
          >
            AI/ML Engineer <span className="text-[#00FF00]">|</span> Founder <span className="text-[#FF00FF]">|</span> Creator
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-wrap justify-center gap-4 mt-12"
          >
            {SOCIALS.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 rounded-full border-2 border-white/20 bg-white/5 backdrop-blur-sm transition-all duration-300 ${social.color} hover:border-transparent hover:scale-110`}
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-[#00FF00] text-black py-4 overflow-hidden border-b-8 border-black flex whitespace-nowrap">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 10 }}
          className="flex font-black text-4xl uppercase tracking-widest"
        >
          <span className="mx-8">BUILDING THE FUTURE OF AI</span>
          <span className="mx-8">✦</span>
          <span className="mx-8">OBSESSED WITH MLOPS</span>
          <span className="mx-8">✦</span>
          <span className="mx-8">SUB-50MS INFERENCE</span>
          <span className="mx-8">✦</span>
          <span className="mx-8">BUILDING THE FUTURE OF AI</span>
          <span className="mx-8">✦</span>
          <span className="mx-8">OBSESSED WITH MLOPS</span>
          <span className="mx-8">✦</span>
          <span className="mx-8">SUB-50MS INFERENCE</span>
          <span className="mx-8">✦</span>
        </motion.div>
      </div>

      {/* About Section */}
      <section className="p-8 md:p-20 bg-zinc-900 grid md:grid-cols-2 gap-12 items-center border-b-8 border-white">
        <div>
          <h2 className="text-5xl md:text-7xl font-black uppercase mb-8 text-[#00FFFF]">About Me</h2>
          <p className="text-xl md:text-2xl leading-relaxed font-medium">
            Machine Learning Engineer passionate about bridging the gap between Data Science and Software Engineering. I specialize in rescuing models from Jupyter notebooks and architecting them into resilient, scalable production systems.
          </p>
          <div className="flex flex-col gap-4 mt-8 font-mono text-lg">
            <div className="flex items-center gap-4"><MapPin className="text-[#FF00FF]" /> Bengaluru, India</div>
            <div className="flex items-center gap-4"><Mail className="text-[#00FF00]" /> sunderlpu@gmail.com</div>
            <div className="flex items-center gap-4"><Phone className="text-[#00FFFF]" /> +91 8639468919</div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FF00FF] to-[#00FFFF] transform rotate-6 rounded-3xl"></div>
          <div className="relative bg-black border-4 border-white p-8 rounded-3xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
            <h3 className="text-3xl font-bold mb-4 flex items-center gap-4"><Rocket className="text-yellow-400" /> Current Mission</h3>
            <p className="text-xl">
              Founder & CEO at <a href="https://sanskaraai.com/" target="_blank" rel="noreferrer" className="text-[#00FF00] underline decoration-4 underline-offset-4 hover:text-white">SanskaraAi</a>. Event Planning is broken and I am fixing it.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="p-8 md:p-20 bg-black border-b-8 border-white">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-16 text-center text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">Experience</h2>
        <div className="max-w-5xl mx-auto space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-zinc-900 border-2 border-zinc-800 p-8 hover:border-white transition-colors duration-300"
            >
              <div className={`absolute top-0 left-0 w-2 h-full ${exp.color} transform origin-left scale-y-0 group-hover:scale-y-100 transition-transform duration-300`}></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <div>
                  <h3 className="text-3xl font-bold uppercase">{exp.title}</h3>
                  <h4 className="text-xl text-gray-400 font-mono mt-1">{exp.company}</h4>
                </div>
                <div className="mt-4 md:mt-0 px-4 py-2 bg-white/10 rounded-full font-mono text-sm inline-block w-max">
                  {exp.date}
                </div>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
                {exp.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="p-8 md:p-20 bg-[#FF00FF] text-black border-b-8 border-black">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-16 text-center">Tech Arsenal</h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto">
          {SKILLS.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.1, rotate: Math.random() * 10 - 5 }}
              className="px-6 py-3 bg-black text-white font-mono text-xl uppercase font-bold border-4 border-black hover:bg-white hover:text-black transition-colors cursor-default shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="p-8 md:p-20 bg-black border-b-8 border-white">
        <h2 className="text-5xl md:text-8xl font-black uppercase mb-16 text-[#00FF00]">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-zinc-900 p-8 border-t-4 border-[#00FFFF] flex flex-col h-full"
            >
              <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 font-mono text-sm mb-6 flex-grow">{project.desc}</p>
              <div className="mt-auto">
                <div className="text-xs uppercase tracking-widest text-[#FF00FF] font-bold mb-2">Tech Stack</div>
                <div className="font-mono text-sm bg-black p-3 border border-zinc-800">{project.tech}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="p-8 md:p-20 bg-[#00FFFF] text-black border-b-8 border-black">
        <div className="max-w-4xl mx-auto text-center">
          <GraduationCap size={80} className="mx-auto mb-8" />
          <h2 className="text-5xl md:text-7xl font-black uppercase mb-8">Education</h2>
          <div className="bg-white border-4 border-black p-8 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] transform rotate-1 hover:rotate-0 transition-transform">
            <h3 className="text-3xl font-bold uppercase mb-2">Lovely Professional University</h3>
            <p className="text-xl font-mono mb-4">B.Tech, Electronics & Communications Engineering</p>
            <p className="text-lg font-bold bg-yellow-400 inline-block px-4 py-1 border-2 border-black">Minor: Robotics & Machine Learning | GPA: 7.98/10</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-8 md:p-20 bg-black text-center">
        <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 text-white">Let's Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF00FF] to-[#00FFFF]">Future</span></h2>
        <a href="mailto:sunderlpu@gmail.com" className="inline-block px-12 py-6 bg-[#00FF00] text-black font-black text-2xl uppercase tracking-widest hover:bg-white transition-colors border-4 border-[#00FF00] hover:border-white">
          Get In Touch
        </a>
        <div className="mt-20 font-mono text-gray-500 text-sm">
          © {new Date().getFullYear()} Hruthik Sai Soma. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
