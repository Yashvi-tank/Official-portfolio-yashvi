import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useAnimation, useMotionValueEvent } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Terminal,
  Cpu,
  Globe,
  ChevronDown,
  Send,
  User,
  MapPin,
  Calendar,
  Briefcase,
  Sparkles,
  Heart,
  Home,
  Layers,
  Zap,
  MessageSquare
} from 'lucide-react';
// import { SiJavascript, SiTypescript, SiReact, SiNodedotjs, SiPython, SiJava, SiTailwindcss, SiMongodb, SiPostgresql, SiFirebase, SiGit, SiDocker } from "react-icons/si";

// --- DATA & TRANSLATIONS ---

const TRANSLATIONS = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact"
    },
    hero: {
      greeting: "Hello, I'm",
      role: "AI Software Engineer",
      scroll: "Scroll Down"
    },
    about: {
      title: "About Me",
      subtitle: "Get to Know",
      cards: [
        { title: "3rd Year at EPITA", subtitle: "Bachelor’s in Computer Science", icon: "Award" },
        { title: "Bridging AI & Design", subtitle: "Driven by innovation and logic", icon: "Laptop" },
        { title: "4+ Major Projects", subtitle: "AI • Web • Android • Networking", icon: "Folder" }
      ],
      bio: [
        "Third-year Computer Science student at EPITA University, blending AI, software engineering, and cybersecurity.",
        "Passionate about solving real problems through intelligent design—from AI compliance assistants to global travel planners.",
        "Seeking a 6-month internship to push technical limits in AI, full-stack, or cybersecurity.",
        "Musician at heart, believing creativity and logic are the dual engines of innovation."
      ],
      cta: "Let's Connect"
    },
    skills: {
      title: "My Skills",
      subtitle: "What I Bring"
    },
    experience: {
      title: "Experience",
      subtitle: "My Journey",
      description: "I’ve gained practical experience across full-stack and AI-focused projects during my studies and internships. My work includes building responsive web interfaces, developing Python-based applications, and integrating APIs for real-time data and automation. Beyond development, I value structured collaboration, version control with Git/GitHub, and iterative learning through project-based experimentation."
    },
    extraCurricular: {
      title: "Extra Curricular",
      subtitle: "Beyond Code",
      badge: "Soft Skills",
      items: [
        {
          role: "Cashier (Part-Time)",
          company: "Intermarché",
          date: "2023 - Present",
          desc: "Developed strong transferable skills including customer service excellence, efficient teamwork under pressure, and stress management in a fast-paced retail environment."
        },
        {
          role: "Freelance Consultant",
          company: "MyCalculus Visa Services - Gujarat, India",
          date: "2022 - 2023",
          desc: "Freelance consultant at MyCalculus Visa Services, managing social media presence and assisting with visa applications — handling client communication, documentation, and timely submissions with accuracy and professionalism."
        }
      ]
    },
    projects: {
      title: "Projects",
      subtitle: "My Work",
      hint: "Drag to navigate",
      demo: "Live Demo",
      github: "GitHub",
      soon: "Soon",
      request: "On Request"
    },
    contact: {
      title: "Contact Me",
      subtitle: "Get In Touch",
      email: "Send a message",
      messenger: "Send a message",
      whatsapp: "Send a message",
      form: {
        name: "Your Full Name",
        email: "Your Email",
        message: "Your Message",
        send: "Send Message"
      }
    }
  },
  fr: {
    nav: {
      about: "À propos",
      experience: "Expérience",
      projects: "Projets",
      contact: "Contact"
    },
    hero: {
      greeting: "Bonjour, je suis",
      role: "Ingénieure Logiciel IA",
      scroll: "Défiler"
    },
    about: {
      title: "À propos de moi",
      subtitle: "Apprenez à connaître",
      cards: [
        { title: "3ème année à EPITA", subtitle: "Bachelor en Informatique", icon: "Award" },
        { title: "Allier IA & Design", subtitle: "Portée par l'innovation et la logique", icon: "Laptop" },
        { title: "4+ Projets Majeurs", subtitle: "IA • Web • Android • Réseaux", icon: "Folder" }
      ],
      bio: [
        "Étudiante en 3ème année d'informatique à l'EPITA, alliant IA, ingénierie logicielle et cybersécurité.",
        "Passionnée par la résolution de problèmes concrets grâce à un design intelligent — des assistants de conformité IA aux planificateurs de voyage mondiaux.",
        "À la recherche d'un stage de 6 mois pour repousser les limites techniques en IA, full-stack ou cybersécurité.",
        "Musicienne dans l'âme, convaincue que créativité et logique sont les deux moteurs de l'innovation."
      ],
      cta: "Connectons-nous"
    },
    skills: {
      title: "Mes Compétences",
      subtitle: "Ce que j'apporte"
    },
    experience: {
      title: "Expérience",
      subtitle: "Mon Parcours",
      description: "J'ai acquis une expérience pratique dans des projets full-stack et axés sur l'IA au cours de mes études et stages. Mon travail comprend la création d'interfaces web réactives, le développement d'applications Python et l'intégration d'API pour les données en temps réel et l'automatisation. Au-delà du développement, j'apprécie la collaboration structurée, le contrôle de version avec Git/GitHub et l'apprentissage itératif par l'expérimentation."
    },
    extraCurricular: {
      title: "Extra-Scolaire",
      subtitle: "Au-delà du Code",
      badge: "Compétences Humaines",
      items: [
        {
          role: "Hôtesse de Caisse (Temps Partiel)",
          company: "Intermarché",
          date: "2023 - Présent",
          desc: "Développement de compétences transversales solides, notamment l'excellence du service client, le travail d'équipe efficace sous pression et la gestion du stress dans un environnement de vente au détail rapide."
        },
        {
          role: "Consultante Freelance",
          company: "MyCalculus Visa Services - Gujarat, Inde",
          date: "2022 - 2023",
          desc: "Consultante freelance chez MyCalculus Visa Services, gestion de la présence sur les réseaux sociaux et assistance aux demandes de visa — gestion de la communication client, de la documentation et des soumissions dans les délais avec précision et professionnalisme."
        }
      ]
    },
    projects: {
      title: "Projets",
      subtitle: "Mon Travail",
      hint: "Glissez pour naviguer",
      demo: "Démo Live",
      github: "GitHub",
      soon: "Bientôt",
      request: "Sur demande"
    },
    contact: {
      title: "Contactez-moi",
      subtitle: "Restons en contact",
      email: "Envoyer un message",
      messenger: "Envoyer un message",
      whatsapp: "Envoyer un message",
      form: {
        name: "Votre Nom Complet",
        email: "Votre Email",
        message: "Votre Message",
        send: "Envoyer le message"
      }
    }
  }
};

const PROJECTS = [
  {
    title: "Solea – Travel Planner Web App",
    image: "/projects/solea.png",
    tech: "Node.js • Express • React • MongoDB • TailwindCSS • JWT",
    description: {
      en: "Solea is a modern travel planner that helps users explore destinations, plan personalized trips, and manage preferences with secure authentication and a smooth interactive UI. Built using the MERN stack for dynamic, scalable performance.",
      fr: "Solea est un planificateur de voyage moderne qui aide les utilisateurs à explorer des destinations, planifier des voyages personnalisés et gérer leurs préférences avec une authentification sécurisée et une interface utilisateur fluide. Construit avec la stack MERN pour une performance dynamique et évolutive."
    },
    github: "https://github.com/Yashvi-tank/Solea"
  },
  {
    title: "AI-Compliance – GDPR Assistant",
    image: "/projects/ai.png",
    tech: "Python • Streamlit • OpenAI API • SQLite • bcrypt",
    description: {
      en: "An AI-powered compliance assistant that analyzes GDPR documents, detects risks, and provides actionable fixes with article citations. Features secure login, local data storage, and a ChatGPT-style user experience.",
      fr: "Un assistant de conformité alimenté par l'IA qui analyse les documents RGPD, détecte les risques et fournit des correctifs exploitables avec des citations d'articles. Dispose d'une connexion sécurisée, d'un stockage de données local et d'une expérience utilisateur de style ChatGPT."
    },
    github: "https://github.com/Yashvi-tank/gdpr-copilot"
  },
  {
    title: "Networking Lab – OSPF & BGP",
    image: "/projects/network.png",
    tech: "GNS3 • Cisco IOS • OSPF • BGP • MPLS • VRF",
    description: {
      en: "Designed and configured a 5-router GNS3 topology using OSPF multi-area and BGP for inter-domain routing. Implemented redundancy, failover, and advanced VPN support with MPLS + VRF integration for enterprise-level scalability.",
      fr: "Conception et configuration d'une topologie GNS3 à 5 routeurs utilisant OSPF multi-zone et BGP pour le routage inter-domaine. Mise en œuvre de la redondance, du basculement et du support VPN avancé avec intégration MPLS + VRF pour une évolutivité de niveau entreprise."
    }
  },
  {
    title: "Red Alert – Android Wellness App",
    image: "/projects/android.png",
    tech: "Java • Android Studio • Firebase Auth • Firestore",
    description: {
      en: "Developed Red Alert, a menstrual and wellness tracking app with mood logging, personalized predictions, and secure Firebase authentication. Built with a clean and modern UI for intuitive health tracking.",
      fr: "Développement de Red Alert, une application de suivi menstruel et de bien-être avec journalisation de l'humeur, prédictions personnalisées et authentification Firebase sécurisée. Construit avec une interface utilisateur propre et moderne pour un suivi de santé intuitif."
    },
    github: "https://github.com/arcreane/android-project-eclipse"
  },
  {
    title: "Student Database Portal",
    image: "/projects/student.png",
    tech: "HTML • CSS • JavaScript • Python • Flask • MySQL",
    description: {
      en: "A web app that automates generating student grade reports from a database. Dynamic pages, basic data visualization, and PDF export integrated with Flask and MySQL.",
      fr: "Une application web qui automatise la génération de bulletins de notes à partir d'une base de données. Pages dynamiques, visualisation de données de base et export PDF intégrés avec Flask et MySQL."
    },
    github: "https://github.com/Yashvi-tank/EPITA-Student-database-Management-portal"
  },
  {
    title: "SyncBeats – Watch Together",
    image: "/projects/syncbeats.png",
    tech: "React • TypeScript • Flask • Socket.IO • TailwindCSS",
    description: {
      en: "Real-time app for watching YouTube together with unique room IDs, live chat, queue management, and synchronized playback. React frontend + Flask-SocketIO backend.",
      fr: "Application temps réel pour regarder YouTube ensemble avec des identifiants de salle uniques, un chat en direct, une gestion de file d'attente et une lecture synchronisée. Frontend React + Backend Flask-SocketIO."
    },
    github: "https://github.com/Yashvi-tank/SyncBeats_TheSangeet"
  }
];

const SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python", "Java",
  "Tailwind CSS", "Framer Motion", "MongoDB", "PostgreSQL", "Firebase",
  "Git", "Docker", "Figma", "OpenAI API", "Flask", "Django"
];

// --- COMPONENTS ---

const Spotlight = ({ mouseX, mouseY }) => {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: useMotionTemplate`
          radial-gradient(
            650px circle at ${mouseX}px ${mouseY}px,
            rgba(14, 165, 233, 0.15),
            transparent 80%
          )
        `,
      }}
    />
  );
};

// --- POWER CAPSULE NAVBAR ---
const Navbar = ({ lang, setLang, t }) => {
  const [activeTab, setActiveTab] = useState('about');

  const navItems = [
    { id: 'about', label: t.nav.about, icon: <User size={18} /> },
    { id: 'skills', label: t.nav.experience, icon: <Zap size={18} /> },
    { id: 'projects', label: t.nav.projects, icon: <Layers size={18} /> },
    { id: 'contact', label: t.nav.contact, icon: <MessageSquare size={18} /> },
  ];

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 p-2 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl shadow-cyan-500/10"
      >
        {/* Logo / Home */}
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-cyan-500/20 text-cyan-400 transition-colors border border-white/5"
        >
          <span className="font-bold tracking-tighter">YT.</span>
        </a>

        {/* Divider */}
        <div className="w-px h-6 bg-white/10 mx-1" />

        {/* Nav Items */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors hover:text-white group"
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white/10 rounded-full border border-white/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className={`relative z-10 flex items-center gap-2 ${activeTab === item.id ? 'text-white' : 'text-gray-400'}`}>
                {item.icon}
                <span className="hidden sm:inline">{item.label}</span>
              </span>
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-white/10 mx-1" />

        {/* Language Toggle */}
        <button
          onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 hover:from-cyan-500/20 hover:to-purple-500/20 border border-white/10 transition-all group"
        >
          <Globe size={16} className="text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
          <span className="text-xs font-bold tracking-wider text-purple-400">{lang.toUpperCase()}</span>
        </button>
      </motion.div>
    </div>
  );
};

// --- DYNAMIC LAYERED HERO ---
const Hero = ({ t, mouseX, mouseY }) => {
  const x = useTransform(mouseX, [0, window.innerWidth], [-40, 40]);
  const y = useTransform(mouseY, [0, window.innerHeight], [-40, 40]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20 perspective-1000 bg-[#0a0a0a]">

      {/* --- LAYER 0: Ambient Gradients --- */}
      <motion.div style={{ x: useTransform(x, v => v * -0.5), y: useTransform(y, v => v * -0.5) }} className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px]" />
      <motion.div style={{ x: useTransform(x, v => v * 0.5), y: useTransform(y, v => v * 0.5) }} className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[100px]" />

      {/* --- LAYER 1: Floating Background Elements (Extreme Depth) --- */}

      {/* Code Snippet Card - Far Back */}
      <motion.div
        style={{ x: useTransform(x, v => v * -1.5), y: useTransform(y, v => v * -1.5), rotate: -25 }}
        className="absolute top-10 left-5 md:left-20 w-72 h-96 bg-black/30 border border-cyan-500/20 backdrop-blur-sm rounded-2xl p-6 z-0 hidden md:block shadow-[0_0_50px_rgba(6,182,212,0.1)]"
        animate={{ y: [0, -30, 0], rotate: [-25, -20, -25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex gap-2 mb-4"><div className="w-3 h-3 rounded-full bg-red-500" /><div className="w-3 h-3 rounded-full bg-yellow-500" /><div className="w-3 h-3 rounded-full bg-green-500" /></div>
        <div className="space-y-3">
          <div className="h-2 w-3/4 bg-cyan-500/30 rounded" />
          <div className="h-2 w-1/2 bg-white/20 rounded" />
          <div className="h-2 w-5/6 bg-purple-500/30 rounded" />
          <div className="h-2 w-2/3 bg-white/15 rounded" />
          <div className="h-2 w-4/5 bg-cyan-500/25 rounded" />
        </div>
        <div className="mt-12 opacity-15"><Terminal size={120} /></div>
      </motion.div>

      {/* Database Schema Card - Mid Back */}
      <motion.div
        style={{ x: useTransform(x, v => v * -0.7), y: useTransform(y, v => v * -0.7), rotate: 18 }}
        className="absolute top-40 left-[5%] w-64 h-72 bg-gradient-to-br from-purple-900/20 to-black/40 border border-purple-500/20 backdrop-blur-md rounded-xl p-5 z-0 hidden lg:block shadow-[0_0_40px_rgba(168,85,247,0.1)]"
        animate={{ y: [0, 25, 0], rotate: [18, 22, 18] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-500/40" />
            <div className="h-2 w-20 bg-white/20 rounded" />
          </div>
          <div className="flex items-center gap-2 ml-4">
            <div className="w-3 h-3 rounded-full bg-cyan-500/40" />
            <div className="h-2 w-16 bg-white/15 rounded" />
          </div>
          <div className="flex items-center gap-2 ml-4">
            <div className="w-3 h-3 rounded-full bg-cyan-500/40" />
            <div className="h-2 w-14 bg-white/15 rounded" />
          </div>
        </div>
        <div className="mt-8 opacity-20"><Cpu size={80} /></div>
      </motion.div>

      {/* API Blueprint - Right Side */}
      <motion.div
        style={{ x: useTransform(x, v => v * 1.2), y: useTransform(y, v => v * 1.2), rotate: -15 }}
        className="absolute top-32 right-[8%] w-80 h-64 bg-gradient-to-br from-cyan-900/20 to-black/40 border border-cyan-500/30 backdrop-blur-md rounded-2xl z-0 hidden md:flex items-center justify-center shadow-[0_0_60px_rgba(6,182,212,0.15)]"
        animate={{ y: [0, 35, 0], rotate: [-15, -10, -15] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="text-center opacity-25 p-6">
          <Globe size={80} className="mx-auto mb-4 text-cyan-400" />
          <div className="space-y-2">
            <div className="h-2 w-32 bg-cyan-500/40 rounded mx-auto" />
            <div className="h-2 w-24 bg-white/20 rounded mx-auto" />
            <div className="h-2 w-28 bg-cyan-500/30 rounded mx-auto" />
          </div>
        </div>
      </motion.div>

      {/* UI Mockup - Bottom Right */}
      <motion.div
        style={{ x: useTransform(x, v => v * 0.9), y: useTransform(y, v => v * 0.9), rotate: 12 }}
        className="absolute bottom-32 right-10 md:right-24 w-72 h-60 bg-gradient-to-br from-white/5 to-black/30 border border-white/15 backdrop-blur-md rounded-xl z-0 hidden md:flex items-center justify-center shadow-[0_0_45px_rgba(255,255,255,0.05)]"
        animate={{ y: [0, 30, 0], rotate: [12, 16, 12] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      >
        <div className="text-center opacity-30 p-4">
          <Layers size={70} className="mx-auto mb-3 text-purple-400" />
          <span className="font-mono text-xs tracking-widest text-gray-400">FULL STACK</span>
        </div>
      </motion.div>

      {/* Rotating Circles - Abstract */}
      <motion.div
        style={{ x: useTransform(x, v => v * 0.4), y: useTransform(y, v => v * 0.4) }}
        className="absolute top-1/3 right-12 w-56 h-56 z-0"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 border-2 border-dashed border-cyan-500/15 rounded-full" />
        <div className="absolute inset-8 border-2 border-dashed border-purple-500/15 rounded-full" />
        <div className="absolute inset-16 border-2 border-dashed border-cyan-500/10 rounded-full" />
      </motion.div>

      {/* Tech Stack Card - Left Bottom */}
      <motion.div
        style={{ x: useTransform(x, v => v * -0.8), y: useTransform(y, v => v * -0.8), rotate: -20 }}
        className="absolute bottom-24 left-[10%] w-64 h-56 bg-black/35 border border-white/10 backdrop-blur-sm rounded-xl p-5 z-0 hidden lg:block shadow-[0_0_35px_rgba(0,0,0,0.3)]"
        animate={{ y: [0, -25, 0], rotate: [-20, -16, -20] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-500/40 to-purple-500/40" />
            <div className="h-2 w-24 bg-white/20 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500/40 to-cyan-500/40" />
            <div className="h-2 w-20 bg-white/20 rounded" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-cyan-500/30 to-purple-500/30" />
            <div className="h-2 w-22 bg-white/20 rounded" />
          </div>
        </div>
        <div className="mt-6 opacity-15"><Code2 size={90} /></div>
      </motion.div>


      {/* --- LAYER 2: Main Content (Center) --- */}
      <div className="text-center z-20 px-4 relative">

        {/* Greeting Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-900/10 backdrop-blur-md mb-6"
        >
          <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">{t.hero.greeting}</span>
        </motion.div>

        {/* Massive Name with Glitch */}
        <div className="relative mb-8 group cursor-default">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            className="text-8xl md:text-[10rem] leading-none font-black tracking-tighter text-white relative z-10 mix-blend-difference"
          >
            YASHVI<br />TANK
          </motion.h1>

          {/* Glitch Layers */}
          <motion.h1
            className="absolute top-0 left-0 text-8xl md:text-[10rem] leading-none font-black tracking-tighter text-cyan-500 opacity-0 group-hover:opacity-60 z-0"
            animate={{ x: [-4, 4, -4], opacity: [0, 0.5, 0] }}
            transition={{ repeat: Infinity, duration: 0.2, repeatDelay: 3 }}
          >
            YASHVI<br />TANK
          </motion.h1>
          <motion.h1
            className="absolute top-0 left-0 text-8xl md:text-[10rem] leading-none font-black tracking-tighter text-purple-500 opacity-0 group-hover:opacity-60 z-0"
            animate={{ x: [4, -4, 4], opacity: [0, 0.5, 0] }}
            transition={{ repeat: Infinity, duration: 0.2, delay: 0.1, repeatRepeat: 3 }}
          >
            YASHVI<br />TANK
          </motion.h1>
        </div>

        {/* Role & CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h5 className="text-2xl md:text-3xl font-light text-gray-300 tracking-widest uppercase bg-black/50 backdrop-blur-sm inline-block px-6 py-2 rounded-lg border-l-4 border-purple-500">
            {t.hero.role}
          </h5>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex justify-center items-center"
        >
          <a href="#contact" className="group relative px-8 py-4 bg-cyan-500 text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105">
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative">{t.about.cta}</span>
          </a>
        </motion.div>
      </div>

      {/* --- LAYER 3: Foreground Elements (Front) --- */}

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-gray-500 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs tracking-widest uppercase">{t.hero.scroll}</span>
        <ChevronDown />
      </motion.div>
    </section>
  );
};

const About = ({ t }) => {
  return (
    <section id="about" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h5 className="text-cyan-400 font-mono text-sm mb-2">{t.about.subtitle}</h5>
        <h2 className="text-4xl font-bold">{t.about.title}</h2>
      </div>

      <div className="grid md:grid-cols-[35%_60%] gap-12 items-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative rounded-3xl overflow-hidden aspect-[3/4] border border-white/10 bg-black/50">
            <img
              src="/profile.jpg"
              alt="Yashvi Tank"
              className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.about.cards.map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center hover:bg-white/10 transition-colors"
              >
                <div className="text-cyan-400 mb-3 flex justify-center">
                  {card.icon === 'Award' && <Briefcase size={24} />}
                  {card.icon === 'Laptop' && <Cpu size={24} />}
                  {card.icon === 'Folder' && <Code2 size={24} />}
                </div>
                <h5 className="font-bold mb-1">{card.title}</h5>
                <small className="text-gray-400 text-xs">{card.subtitle}</small>
              </motion.div>
            ))}
          </div>

          {/* Refined, Concise Bio with Staggered Animation */}
          <div className="relative pt-8">
            <div className="absolute top-0 left-0 w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mb-8" />

            <ul className="space-y-4 text-gray-300 leading-relaxed font-light text-lg list-disc pl-5 marker:text-cyan-400">
              {t.about.bio.map((point, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};



import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

const SKILL_ICONS = [
  { icon: "JS", color: '#F7DF1E' },
  { icon: "TS", color: '#3178C6' },
  { icon: "React", color: '#61DAFB' },
  { icon: "Node", color: '#339933' },
  { icon: "Python", color: '#3776AB' },
  { icon: "Java", color: '#007396' },
  { icon: "Tailwind", color: '#06B6D4' },
  { icon: "Framer", color: '#0055FF' },
  { icon: "MongoDB", color: '#47A248' },
  { icon: "Postgres", color: '#4169E1' },
  { icon: "Firebase", color: '#FFCA28' },
  { icon: "Git", color: '#F05032' },
  { icon: "Docker", color: '#2496ED' },
  { icon: "Flask", color: '#FFFFFF' },
  { icon: "Django", color: '#092E20' },
];

const SkillSphere = ({ isHovered }) => {
  const groupRef = useRef();
  const [isDragging, setIsDragging] = useState(false);

  useFrame((state, delta) => {
    if (groupRef.current && !isDragging) {
      const speed = isHovered ? 0.5 : 0.2;
      groupRef.current.rotation.y += delta * speed;
      groupRef.current.rotation.x += delta * speed * 0.3;
    }
  });

  // Distribute skills on sphere using golden angle
  const positions = useMemo(() => {
    const phi = Math.PI * (3 - Math.sqrt(5));
    const n = SKILL_ICONS.length;
    const radius = 4;

    return SKILL_ICONS.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const yPos = y * radius;

      return { ...skill, position: [x, yPos, z] };
    });
  }, []);

  return (
    <group ref={groupRef}>
      {positions.map((skill, i) => (
        <group key={i} position={skill.position}>
          {/* Circular background */}
          <mesh>
            <circleGeometry args={[0.8, 32]} />
            <meshBasicMaterial
              color={skill.color}
              opacity={0.3}
              transparent
            />
          </mesh>

          {/* Text label */}
          <Text
            position={[0, 0, 0.01]}
            fontSize={0.4}
            color={skill.color}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.03}
            outlineColor="#000000"
          >
            {skill.icon}
          </Text>

          {/* Glow effect */}
          <pointLight
            position={[0, 0, 0.5]}
            color={skill.color}
            intensity={1}
            distance={3}
          />
        </group>
      ))}

      {/* Wireframe sphere for reference */}
      <mesh>
        <sphereGeometry args={[4, 32, 32]} />
        <meshBasicMaterial
          color="#00ffff"
          wireframe
          opacity={0.15}
          transparent
        />
      </mesh>
    </group>
  );
};

const IconSphere = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-full h-[600px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00ffff" />

        <SkillSphere isHovered={isHovered} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          autoRotate={false}
        />
      </Canvas>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent rounded-full blur-3xl opacity-30 pointer-events-none" />
    </div>
  );
};

const Skills = ({ t }) => {
  return (
    <section id="skills" className="py-20 px-6 overflow-hidden relative min-h-[800px] flex flex-col justify-center">
      <div className="text-center mb-10 relative z-10">
        <h5 className="text-cyan-400 font-mono text-sm mb-2">{t.skills.subtitle}</h5>
        <h2 className="text-4xl font-bold">{t.skills.title}</h2>
      </div>

      <IconSphere />

      {/* Extra Curricular Section - Visually Distinct */}
      <div className="max-w-4xl mx-auto mt-12 grid gap-6">
        {t.extraCurricular.items.map((item, index) => (
          <div key={index} className="relative p-8 rounded-3xl bg-gradient-to-r from-cyan-900/20 to-purple-900/20 border border-white/10 overflow-hidden group hover:border-cyan-500/30 transition-colors transform hover:scale-[1.02] duration-500">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
              <Heart size={100} />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0 p-6 bg-white/10 rounded-full group-hover:scale-110 transition-transform">
                <User size={32} className="text-cyan-400" />
              </div>

              <div className="flex-grow text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
                  <h3 className="text-2xl font-bold">{t.extraCurricular.title}</h3>
                  <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold border border-purple-500/30">
                    {t.extraCurricular.badge}
                  </span>
                </div>

                <h4 className="text-xl font-medium text-white mb-1">{item.role}</h4>
                <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><Briefcase size={14} /> {item.company}</span>
                  <span className="flex items-center gap-1"><Calendar size={14} /> {item.date}</span>
                </div>

                <p className="text-gray-300 italic">"{item.desc}"</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Projects = ({ lang, t }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Bold contrasting colors for each project
  const projectColors = [
    { bg: 'from-cyan-600 to-blue-700', border: 'border-cyan-500', shadow: 'shadow-cyan-500/50' },
    { bg: 'from-purple-600 to-purple-700', border: 'border-purple-500', shadow: 'shadow-purple-500/50' },
    { bg: 'from-pink-600 to-rose-700', border: 'border-pink-500', shadow: 'shadow-pink-500/50' },
    { bg: 'from-purple-600 to-indigo-700', border: 'border-purple-500', shadow: 'shadow-purple-500/50' },
    { bg: 'from-orange-600 to-red-700', border: 'border-orange-500', shadow: 'shadow-orange-500/50' },
    { bg: 'from-teal-600 to-cyan-700', border: 'border-teal-500', shadow: 'shadow-teal-500/50' },
  ];

  return (
    <section id="projects" ref={sectionRef} className="relative bg-[#0a0a0a] py-20">
      {/* Header - Fixed at top */}
      <div className="sticky top-24 z-50 text-center py-6 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 mb-10">
        <h5 className="text-cyan-400 font-mono text-xs mb-1">{t.projects.subtitle}</h5>
        <h2 className="text-3xl font-bold mb-2">{t.projects.title}</h2>
        <div className="flex items-center justify-center gap-2 text-gray-500 text-xs">
          <ChevronDown size={12} className="animate-bounce" /> Scroll to explore
        </div>
      </div>

      {/* Stacking Cards Container */}
      <div className="relative">
        {PROJECTS.map((project, index) => {
          const targetScale = 1 - ((PROJECTS.length - index) * 0.05);
          const colorScheme = projectColors[index % projectColors.length];

          return (
            <div
              key={index}
              className="sticky flex items-center justify-center px-4 md:px-6 mb-8"
              style={{
                top: `${160 + index * 30}px`,
              }}
            >
              <motion.div
                style={{
                  scale: useTransform(
                    scrollYProgress,
                    [index / PROJECTS.length, (index + 1) / PROJECTS.length],
                    [1, targetScale]
                  ),
                  rotateX: useTransform(
                    scrollYProgress,
                    [index / PROJECTS.length, (index + 1) / PROJECTS.length],
                    [0, -3]
                  ),
                  transformStyle: 'preserve-3d',
                  perspective: '1000px',
                }}
                className={`w-full max-w-5xl h-[400px] rounded-2xl border-2 ${colorScheme.border} ${colorScheme.shadow} shadow-xl overflow-hidden relative`}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorScheme.bg} opacity-95`} />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col md:flex-row">
                  {/* Left: Image */}
                  <div className="md:w-2/5 h-1/2 md:h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/30" />
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/50" />
                  </div>

                  {/* Right: Content */}
                  <div className="md:w-3/5 h-1/2 md:h-full p-6 md:p-8 flex flex-col justify-center bg-black/20 backdrop-blur-sm">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-4"
                    >
                      <h3 className="text-3xl md:text-4xl font-black text-white drop-shadow-lg leading-tight">
                        {project.title}
                      </h3>

                      <p className="text-gray-100 text-base leading-relaxed line-clamp-3">
                        {project.description[lang]}
                      </p>

                      <div className="text-xs font-mono text-white/90 p-3 bg-black/30 rounded-lg border border-white/20 backdrop-blur-md inline-block">
                        {project.tech}
                      </div>

                      <div className="flex gap-3 pt-2">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black font-bold hover:bg-gray-200 transition-all hover:scale-105 shadow-lg text-sm"
                          >
                            <Github size={18} /> {t.projects.github}
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black/40 text-white font-bold hover:bg-black/60 transition-all hover:scale-105 border border-white/30 backdrop-blur-md shadow-lg text-sm"
                          >
                            <ExternalLink size={18} /> {t.projects.demo}
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute bottom-4 left-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// --- DECAY CARD COMPONENT ---
const DecayCard = ({ text }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [decayLevel, setDecayLevel] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDecayLevel(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Function to create decay effect on text
  const createDecayText = (text) => {
    return text.split('').map((char, i) => {
      const shouldDecay = Math.random() > 0.7;
      const decayIntensity = Math.random();

      return (
        <span
          key={i}
          className="inline-block"
          style={{
            opacity: shouldDecay ? 0.3 + decayIntensity * 0.7 : 1,
            transform: shouldDecay ? `translateY(${Math.random() * 4 - 2}px) translateX(${Math.random() * 4 - 2}px) rotate(${Math.random() * 10 - 5}deg)` : 'none',
            filter: shouldDecay ? `blur(${Math.random() * 2}px)` : 'none',
            transition: 'all 0.1s ease'
          }}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className="relative w-full flex items-center justify-center py-8">
      <motion.div
        className="relative w-[320px] h-[200px] cursor-pointer"
        onClick={() => setIsRevealed(!isRevealed)}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Animated Glowing Shadow */}
        <motion.div
          className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-2xl blur-xl opacity-60"
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [0.98, 1.02, 0.98],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Card Background with Decay */}
        <div className="absolute inset-0 bg-black rounded-2xl border border-cyan-500/30 shadow-2xl overflow-hidden relative z-10">
          {/* Noise/Grain Texture */}
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='2' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Decay Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0],
                y: [0, -20, -40],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center p-6">
            {!isRevealed ? (
              <>
                {/* Decaying YT Text */}
                <div className="relative mb-6">
                  <div className="text-8xl font-black text-cyan-400 relative">
                    {createDecayText('YT')}

                    {/* Fragmented pieces */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-cyan-400/20 text-4xl font-black"
                        style={{
                          left: `${-20 + Math.random() * 140}%`,
                          top: `${-20 + Math.random() * 140}%`,
                        }}
                        animate={{
                          opacity: [0, 0.3, 0],
                          y: [0, Math.random() * 20 - 10],
                          x: [0, Math.random() * 20 - 10],
                          rotate: [0, Math.random() * 30 - 15],
                        }}
                        transition={{
                          duration: 1 + Math.random(),
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      >
                        {['Y', 'T'][Math.floor(Math.random() * 2)]}
                      </motion.div>
                    ))}
                  </div>

                  {/* Glitch overlay */}
                  <motion.div
                    className="absolute inset-0 text-8xl font-black text-purple-400 mix-blend-screen"
                    animate={{
                      opacity: [0, 0.3, 0],
                      x: [-2, 2, -2],
                    }}
                    transition={{
                      duration: 0.2,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  >
                    YT
                  </motion.div>
                </div>

                {/* Decaying subtitle */}
                <motion.div
                  className="text-xs font-mono text-gray-400 tracking-widest"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {createDecayText('CLICK TO REVEAL')}
                </motion.div>

                {/* Scan lines */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent pointer-events-none"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
              </>
            ) : (
              <>
                {/* Email Reveal with Decay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center w-full"
                >
                  <div className="text-cyan-400 font-black text-xs mb-4 tracking-widest">
                    {createDecayText('EMAIL ADDRESS')}
                  </div>

                  <div className="bg-black/80 px-4 py-3 rounded-lg border border-cyan-400/40 backdrop-blur-sm mb-4">
                    <code className="text-cyan-300 font-mono text-sm font-bold block">
                      {text}
                    </code>
                  </div>

                  <motion.div
                    className="text-purple-400 font-mono text-[10px] tracking-wider"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    {createDecayText('CLICK TO HIDE')}
                  </motion.div>
                </motion.div>
              </>
            )}
          </div>

          {/* Decaying corner brackets */}
          <motion.div
            className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-cyan-400/50"
            animate={{
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-cyan-400/50"
            animate={{
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div
            className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-purple-400/50"
            animate={{
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.div
            className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-purple-400/50"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </div>
      </motion.div>
    </div>
  );
};

const Contact = ({ t }) => {
  const [state, handleSubmit] = useForm("movzgzzb");

  return (
    <section id="contact" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h5 className="text-cyan-400 font-mono text-sm mb-2">{t.contact.subtitle}</h5>
        <h2 className="text-4xl font-bold">{t.contact.title}</h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Side: Decay Card */}
        <div className="relative flex justify-center items-start lg:sticky lg:top-32">
          <div className="w-full max-w-md">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-full blur-3xl" />
            <DecayCard text="yashvit1919@gmail.com" />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full">
          <div className="bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

            {/* Success Message */}
            {state.succeeded && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-4 rounded-xl border bg-cyan-500/10 border-cyan-500/30 text-cyan-400"
              >
                Thanks for your message! I'll get back to you soon.
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm text-gray-400 ml-1">
                  {t.contact.form.name}
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  disabled={state.submitting}
                  className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 outline-none transition-colors focus:bg-black/80 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm text-gray-400 ml-1">
                  {t.contact.form.email}
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  disabled={state.submitting}
                  className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 outline-none transition-colors focus:bg-black/80 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm text-gray-400 ml-1">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  disabled={state.submitting}
                  className="w-full p-4 rounded-xl bg-black/50 border border-white/10 focus:border-cyan-400 outline-none transition-colors focus:bg-black/80 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                ></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold hover:opacity-90 transition-opacity shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {state.submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  t.contact.form.send
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-12 text-center border-t border-white/10">
      <a href="#" className="text-2xl font-bold tracking-tighter mb-6 inline-block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">YASHVI TANK</a>

      <div className="flex justify-center gap-6 mb-8">
        <a href="https://github.com/Yashvi-tank" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"><Github size={20} /></a>
        <a href="https://www.linkedin.com/in/yashvi-tank-247bb2230" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"><Linkedin size={20} /></a>
      </div>

      <div className="text-gray-500 text-sm">
        <small>&copy; 2025 Yashvi Tank. All rights reserved.</small>
      </div>
    </footer>
  );
};

// --- MAIN APP ---

function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  // Lifted mouse state for global interactions (Spotlight + Bubbles + Hero Parallax)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans selection:bg-cyan-500/30">
      <Spotlight mouseX={mouseX} mouseY={mouseY} />
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main className="relative z-10">
        <Hero t={t} mouseX={mouseX} mouseY={mouseY} />
        <About t={t} />
        <Skills t={t} mouseX={mouseX} mouseY={mouseY} />
        <Projects lang={lang} t={t} />
        <Contact t={t} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
