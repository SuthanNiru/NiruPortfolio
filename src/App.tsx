/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  GraduationCap, 
  User, 
  ChevronRight,
  Terminal,
  Database,
  Globe,
  Smartphone,
  Cpu,
  Menu,
  X,
  Download
} from 'lucide-react';

// --- Components ---

const TypewriterText = ({ text, delay = 0 }: { text: string, delay?: number }) => {
  const characters = Array.from(text);
  
  return (
    <>
      {characters.map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.01,
            delay: delay + (index * 0.04),
            ease: "linear"
          }}
        >
          {char}
        </motion.span>
      ))}
    </>
  );
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Projects', href: '#projects' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen ? 'py-4 bg-zinc-950/80 backdrop-blur-md border-b border-white/5' : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 md:px-12 lg:px-24 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-xl md:text-2xl font-bold tracking-tighter text-white"
          >
            Niru<span className="text-cyan-400">.</span>G
          </motion.div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-mono font-medium text-slate-400 hover:text-cyan-400 uppercase tracking-widest transition-colors"
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="mailto:gnirujananthan@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-mono font-bold hover:bg-white/20 transition-colors uppercase tracking-widest"
            >
              Contact
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-950 border-b border-white/5 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-mono font-medium text-slate-400 hover:text-cyan-400 uppercase tracking-widest transition-colors py-2"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="mailto:gnirujananthan@gmail.com"
                  className="mt-2 px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-center text-xs font-mono font-bold uppercase tracking-widest"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

const SectionHeading = ({ children, icon: Icon, id }: { children: React.ReactNode, icon: any, id: string }) => (
  <div id={id} className="flex flex-col gap-2 mb-12 scroll-mt-24">
    <div className="flex items-center gap-3">
      <div className="glow-point" />
      <span className="accent-text">{children}</span>
    </div>
    <div className="h-px bg-white/5 w-full mt-2" />
  </div>
);

const ExperienceItem = ({ role, company, type, period, description, techs }: any) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-[-4.5px] top-1 glow-point" />
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-xl font-semibold text-white tracking-tight">{role}</h3>
      <span className="text-[10px] font-mono bg-white/10 px-2 py-1 rounded text-slate-400 uppercase">
        {period}
      </span>
    </div>
    <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
      <Briefcase size={14} className="text-cyan-400" />
      <span>{company}</span>
      <span className="text-slate-600 px-2">//</span>
      <span className="text-slate-500 italic lowercase">{type}</span>
    </div>
    <p className="text-slate-400 leading-relaxed mb-6 max-w-2xl text-sm">
      {description}
    </p>
    <div className="flex flex-wrap gap-2">
      {techs.map((tech: string) => (
        <span key={tech} className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] text-cyan-400 uppercase tracking-tighter">
          {tech}
        </span>
      ))}
    </div>
  </motion.div>
);

const ProjectCard = ({ title, description, tags, link }: any) => {
  const isLinkValid = link && link !== '#';
  
  return (
    <motion.a 
      href={isLinkValid ? link : undefined}
      target={isLinkValid ? "_blank" : undefined}
      rel={isLinkValid ? "noopener noreferrer" : undefined}
      whileHover={isLinkValid ? { y: -5, borderColor: 'rgba(34, 211, 238, 0.3)' } : {}}
      className={`immersive-card p-6 group h-full flex flex-col justify-between transition-colors ${isLinkValid ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full glow-sm" />
            <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors uppercase">{title}</h3>
          </div>
          {isLinkValid && (
            <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-500 group-hover:text-white group-hover:bg-white/10 transition-all">
              <ExternalLink size={16} />
            </div>
          )}
        </div>
        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        {tags.map((tag: string) => (
          <span key={tag} className="text-[10px] uppercase tracking-widest font-mono text-slate-500 font-bold">
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
};

// --- Content Data ---

const PROJECTS = [
  {
    title: "Garment Solution System",
    description: "Worked as a developer on a garment solution website, contributing to frontend and backend development, implementing responsive design, and ensuring smooth user experience for inventory management and order processing systems.",
    tags: ["Angular", "Node.js", "SQL"],
    link: "#"
  },
  {
    title: "Hoop Member",
    description: "Developed a Basketball organization system using React enabling efficient player management, match booking and admin/user authentication. Utilized SQL for structured data storage.",
    tags: ["React", "SQL"],
    link: "https://github.com/SuthanNiru/hoopmember.git"
  },
  {
    title: "Airline Reservation System",
    description: "Created a flight booking platform using React, Node.js and SQL, offering an intuitive interface, dynamic search, and optimized queries.",
    tags: ["React", "Node.js", "SQL"],
    link: "https://github.com/SuthanNiru/Airline.git"
  },
  {
    title: "BookingMaster.lk",
    description: "Created a theatre booking website using React and Redux, allowing users to browse shows, book seats, and manage login/registration.",
    tags: ["React", "Redux"],
    link: "https://github.com/SuthanNiru/BookingMaster.git"
  },
  {
    title: "Outer Clove Restaurant",
    description: "Designed and developed a restaurant website using HTML, CSS and PHP, featuring dynamic menus, reservation functionality, and admin tools for efficient staff and customer management.",
    tags: ["HTML", "CSS", "PHP"],
    link: "https://github.com/SuthanNiru/outerclove.git"
  },
  {
    title: "Personal Portfolio",
    description: "Designed and developed a sleek and modern portfolio to showcase projects, skills, and social links. Optimized for readability and aesthetics.",
    tags: ["React", "Framer Motion"],
    link: "https://github.com/SuthanNiru/portfolio.git"
  },
  {
    title: "MegaCityCab",
    description: "Developed a full-stack web application for a cab service that enables customers to book rides online and allows administrators to manage booking records.",
    tags: ["JSX", "CSS", "Java Servlets", "MySQL"],
    link: "https://github.com/SuthanNiru/Megacitycab"
  },
  {
    title: "Personality Prediction System",
    description: "Developed a supervised ML system to predict personality traits (Introvert/Extrovert) using behavioral data from Kaggle.",
    tags: ["Python", "Pandas", "Scikit-learn", "ML"],
    link: "https://github.com/SuthanNiru/PersonalityPredictionSystem"
  }
];

export default function App() {
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Extract unique tags from PROJECTS
  const allTags = ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.tags)))].filter(tag => 
    // Only show common tech tags for the filter bar to keep it clean
    ['All', 'Angular', 'React', 'Node.js', 'SQL', 'Flutter', 'Firebase', 'WebSockets', 'Supabase'].includes(tag)
  );

  const filteredProjects = selectedTag === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.tags.includes(selectedTag));

  return (
    <div className="min-h-screen font-sans bg-zinc-950 overflow-x-hidden flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-50px] right-[-50px] w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
        </div>

        <div className="relative z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-[10px] font-mono font-bold uppercase tracking-widest mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            V2 // 2026 EDITION
          </motion.div>
          
          <h1 
            className="text-4xl md:text-7xl font-bold tracking-tight mb-4 text-white uppercase leading-none min-h-[1.2em]"
          >
            <TypewriterText text="NIRUJANANTHAN" delay={0.5} />
            <br />
            <span className="text-white/20">
              <TypewriterText text="GUNANANTHASUTHAN" delay={1.2} />
            </span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-[4px] h-[0.8em] bg-cyan-400 align-middle ml-2 glow-sm"
            />
          </h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <p className="accent-text text-lg">Software Engineer / Full-Stack Developer</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.a
              href="https://drive.google.com/drive/folders/1l4jwOGsncdJhtLWH9T-Zo44P4RNvQY-e?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-cyan-500 text-zinc-950 font-bold text-sm tracking-tight flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-shadow hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
            >
              <Download size={16} /> Download CV
            </motion.a>
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm tracking-tight flex items-center gap-2 transition-colors hover:bg-white/10"
            >
              Explore Projects <ChevronRight size={16} />
            </motion.a>
            <motion.a
              href="mailto:gnirujananthan@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm tracking-tight flex items-center gap-2 transition-colors hover:bg-white/10"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 flex flex-col items-center gap-3"
        >
          <span className="mono-label">Navigation Link</span>
          <div className="w-px h-10 bg-gradient-to-b from-cyan-400 to-transparent" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={User} id="about">Biometric Data</SectionHeading>
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6 text-slate-400 text-sm leading-relaxed"
          >
            <p>
              I am a <span className="text-white font-semibold">dedicated Software Engineering student</span> at Cardiff Metropolitan University (UK) through ICBT Campus, currently working as a <span className="text-white font-semibold">part-time Software Engineering Intern</span>. I have a strong foundation in web development and enjoy improving my skills through real-world projects.
            </p>
            <p>
              I now work on full-stack development tasks, solve practical problems, and collaborate with a team in a professional environment. I am a quick learner with strong problem-solving skills and a passion for building efficient and reliable applications.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
              <a 
                href="mailto:gnirujananthan@gmail.com"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-cyan-400 transition-colors"
              >
                <div className="text-cyan-400 mb-3"><Mail size={18} /></div>
                <div className="text-white font-semibold text-xs uppercase tracking-widest mb-1">Email</div>
                <p className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors">gnirujananthan@gmail.com</p>
              </a>
              <a 
                href="tel:+94776612743"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-cyan-400 transition-colors"
              >
                <div className="text-cyan-400 mb-3"><Smartphone size={18} /></div>
                <div className="text-white font-semibold text-xs uppercase tracking-widest mb-1">Mobile</div>
                <p className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors">+94 77 661 2743</p>
              </a>
              <a 
                href="https://www.linkedin.com/in/nirujananthan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-cyan-400 transition-colors"
              >
                <div className="text-cyan-400 mb-3"><Linkedin size={18} /></div>
                <div className="text-white font-semibold text-xs uppercase tracking-widest mb-1">LinkedIn</div>
                <p className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors">/in/nirujananthan</p>
              </a>
              <a 
                href="https://github.com/SuthanNiru" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-cyan-400 transition-colors"
              >
                <div className="text-cyan-400 mb-3"><Github size={18} /></div>
                <div className="text-white font-semibold text-xs uppercase tracking-widest mb-1">GitHub</div>
                <p className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors">/SuthanNiru</p>
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Church+Lane,+Jaffna"
                target="_blank" 
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white/5 border border-white/10 group hover:border-cyan-400 transition-colors sm:col-span-2 lg:col-span-1"
              >
                <div className="text-cyan-400 mb-3"><Globe size={18} /></div>
                <div className="text-white font-semibold text-xs uppercase tracking-widest mb-1">Address</div>
                <p className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors">Church Lane, Jaffna</p>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={Briefcase} id="experience">Professional Experience</SectionHeading>
        <div className="max-w-3xl">
          <ExperienceItem 
            role="Freelancer - Intern Software Engineer"
            company="Varaprada Solutionz (Pvt) Ltd"
            type="Part-time"
            period="2025 SEPTEMBER - PRESENT"
            description="Worked as a developer on a garment solution website, contributing to frontend and backend development, implementing responsive design, and ensuring smooth user experience for inventory management and order processing systems."
            techs={["Angular", "Node.js", "SQL"]}
          />
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={GraduationCap} id="education">Academic Background</SectionHeading>
        <div className="grid grid-cols-1 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="immersive-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white tracking-tight mb-2">BSc (Hons) Software Engineering</h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Globe size={14} className="text-cyan-400" />
                <span>Cardiff Metropolitan University – ICBT Campus</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
               <span className="mono-label text-cyan-400 mb-1 leading-none uppercase">Status: In Progress</span>
               <div className="flex flex-col items-end gap-0.5">
                <span className="text-slate-500 font-mono text-[10px] uppercase tracking-tighter">Started // 2024</span>
                <span className="text-cyan-500/50 font-mono text-[10px] uppercase tracking-tighter">Current // PRESENT</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="immersive-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white tracking-tight mb-2">Higher Diploma in Computing Software Engineering</h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Globe size={14} className="text-cyan-400" />
                <span>Cardiff Metropolitan University – ICBT Campus</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
               <span className="mono-label text-green-400 mb-1 leading-none uppercase">Grade: Merit</span>
               <div className="flex flex-col items-end gap-0.5">
                <span className="text-slate-500 font-mono text-[10px] uppercase tracking-tighter">Started // 2022</span>
                <span className="text-green-500/50 font-mono text-[10px] uppercase tracking-tighter">Finished // 2024</span>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="immersive-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
          >
            <div>
              <h3 className="text-xl font-semibold text-white tracking-tight mb-2">Digital Marketing Level 2</h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Globe size={14} className="text-cyan-400" />
                <span>Asia Chartered Institute of Digital Marketing</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
               <span className="mono-label text-green-400 mb-1 leading-none uppercase">Grade: Merit</span>
               <span className="text-slate-500 font-mono text-[10px] uppercase tracking-tighter">Finished // CERTIFIED</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={Cpu} id="certificates">Certificates & Accreditations</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Digital Marketing", issuer: "ACIDM", status: "VERIFIED" },
            { title: "Frontend Development", issuer: "Great Learning", status: "COMPLETED" },
            { title: "Full Stack Development", issuer: "Udemy", status: "COMPLETED" }
          ].map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="immersive-card p-6 border-l-2 border-l-cyan-400/50 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-white font-bold mb-1 tracking-tight uppercase text-sm">{cert.title}</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">{cert.issuer}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[9px] font-mono text-cyan-400/50">SYSTEM_AUTH</span>
                <span className="text-[9px] font-mono text-slate-500">{cert.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Development Stack Section */}
      <section id="tech-stack" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={Cpu} id="tech-stack">Development Stack</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Globe size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">React</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">UI Library</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '90%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Code2 size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">Angular</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Frontend Framework</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Terminal size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">Node.js</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Backend Logic</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '90%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Database size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">SQL</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Database Modeling</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '80%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          {/* New Additions from Marquee */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Code2 size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">TypeScript</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Typed Javascript</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '95%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Code2 size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">Languages</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">JS, Java, PHP, C#, Python</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="immersive-card p-8 group hover:border-cyan-400/50 transition-colors"
          >
            <div className="flex flex-col gap-4">
              <div className="text-cyan-400"><Smartphone size={32} /></div>
              <div>
                <h4 className="text-xl font-bold text-white tracking-tight mb-1">Design & Tools</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Figma, Postman, Git/GitHub</p>
              </div>
              <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '75%' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Language Knowledge Section */}
      <section id="languages" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <SectionHeading icon={Globe} id="languages">Language Knowledge</SectionHeading>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="immersive-card p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-zinc-950 transition-colors">
                <span className="font-mono font-bold">EN</span>
              </div>
              <div>
                <h4 className="text-white font-bold tracking-tight">English</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Fluent Proficiency</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="immersive-card p-6 flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-zinc-950 transition-colors">
                <span className="font-mono font-bold">TA</span>
              </div>
              <div>
                <h4 className="text-white font-bold tracking-tight">Tamil</h4>
                <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">Native Proficiency</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="w-full px-6 md:px-12 lg:px-24 py-24 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeading icon={Code2} id="projects">Technical Output</SectionHeading>
          
          <div className="flex flex-wrap gap-2 pb-12 md:pb-0">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-widest transition-all ${
                  selectedTag === tag 
                    ? 'bg-cyan-500 text-zinc-950 shadow-[0_0_15px_rgba(34,211,238,0.4)]' 
                    : 'bg-white/5 border border-white/10 text-slate-500 hover:text-slate-300 hover:bg-white/10'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-12 lg:px-24 py-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 font-mono text-[10px] text-slate-600 uppercase tracking-widest">
        <div>PORTFOLIO // VERSION.2.2.0</div>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          System Active // 2026 Edition
        </div>
        <div className="flex gap-8">
          <a href="https://github.com/SuthanNiru" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors tracking-widest">GH/SuthanNiru</a>
          <a href="https://www.linkedin.com/in/nirujananthan" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors tracking-widest">LI/nirujananthan</a>
        </div>
      </footer>
    </div>
  );
}

