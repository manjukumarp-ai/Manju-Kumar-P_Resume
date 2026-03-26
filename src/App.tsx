/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Map, 
  Layers, 
  Database, 
  Code, 
  Mail, 
  Linkedin, 
  Download, 
  ExternalLink, 
  BookOpen, 
  Briefcase, 
  ChevronRight,
  Globe,
  Compass,
  Menu,
  X,
  LucideIcon,
  Cpu,
  BarChart3,
  MapPin,
  ShieldCheck,
  GraduationCap,
  Building2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: LucideIcon }) => (
  <div className="flex items-center gap-2 mb-6">
    <div className="p-2 rounded-full bg-blue-50 text-blue-600">
      <Icon size={18} />
    </div>
    <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">{children}</h2>
  </div>
);

const SkillCard = ({ title, skills, icon: Icon }: { title: string, skills: string[], icon: LucideIcon }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 rounded-3xl bg-white border border-slate-100 hover:border-blue-200 transition-all shadow-sm hover:shadow-xl"
  >
    <div className="flex items-center gap-2 mb-3 text-blue-500">
      <Icon size={20} strokeWidth={1.5} />
      <h3 className="font-sans font-bold text-base text-slate-900">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-1">
      {skills.map((skill) => (
        <span key={skill} className="px-3 py-1 text-xs font-semibold rounded-md bg-blue-50 text-blue-700 border border-blue-100">
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

interface Project {
  title: string;
  category: string;
  description: string;
  specs: string[];
  methodology: string;
  outcomes: string[];
  icon: any;
}

const ProjectModal = ({ project, onClose }: { project: Project, onClose: () => void }) => {
  const CategoryIcon = project.icon;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={e => e.stopPropagation()}
      >
        <div className="md:w-1/2 h-64 md:h-auto relative bg-slate-50 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-[0.05]">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>
          <motion.div 
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="relative z-10 text-blue-600/20"
          >
            <CategoryIcon size={240} strokeWidth={0.5} />
          </motion.div>
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-slate-900 hover:bg-blue-600 hover:text-white transition-all shadow-lg md:hidden"
          >
            <X size={20} />
          </button>
        </div>
        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto custom-scrollbar">
          <div className="hidden md:flex justify-end mb-4">
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all"
            >
              <X size={18} />
            </button>
          </div>
          <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-2">{project.category}</div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 leading-tight">{project.title}</h3>
          
          <div className="space-y-4">
            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Technologies Used</h4>
              <div className="flex flex-wrap gap-1">
                {project.specs.map((spec, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-slate-50 text-slate-600 border border-slate-200">
                    {spec}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Methodology</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                {project.methodology}
              </p>
            </section>

            <section>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Key Insights</h4>
              <ul className="space-y-1">
                {project.outcomes.map((outcome, idx) => (
                  <li key={idx} className="text-slate-600 text-sm flex gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectCard: React.FC<{ project: Project, onClick: () => void }> = ({ project, onClick }) => {
  const CategoryIcon = project.icon;

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all cursor-pointer"
    >
      <div className="aspect-video overflow-hidden bg-slate-50 flex items-center justify-center relative">
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        </div>
        <div className="text-blue-600/10 group-hover:text-blue-600/20 transition-colors">
          <CategoryIcon size={80} strokeWidth={1} />
        </div>
        <div className="absolute inset-0 bg-blue-900/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="px-6 py-3 rounded-full bg-white text-blue-600 text-xs font-bold uppercase tracking-widest shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform">
            View Case Study
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">{project.category}</div>
        <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{project.title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{project.description}</p>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const projects: Project[] = [
    {
      title: "Reservoir Induced Spatio-temporal changes on Landscape Transformation",
      category: "PhD Project",
      description: "Risk assessment of heritage sites and urban growth analysis in Bagalkot District using multi-temporal satellite data.",
      specs: ["ArcGIS", "Remote Sensing", "Spatio-temporal Analysis", "Risk Assessment"],
      methodology: "Examining overall risk to world heritage sites, analyzing the effect of submergence on city growth, and studying water body availability using RS & GIS (1989-2019).",
      outcomes: [
        "Completed risk assessment for historical Badami Town.",
        "Quantified urban growth patterns post-submergence.",
        "Developed a monitoring framework for heritage site preservation."
      ],
      icon: GraduationCap
    },
    {
      title: "Smart City Planning using Geo-informatics for Badami Town",
      category: "MTech Project",
      description: "Strategic urban planning and infrastructure development using advanced geospatial modeling.",
      specs: ["Geo-informatics", "Urban Planning", "Spatial Modeling", "Badami Town"],
      methodology: "Integrated diverse spatial datasets to create a comprehensive smart city blueprint, focusing on resource management and infrastructure optimization.",
      outcomes: [
        "Proposed optimized utility networks for the town.",
        "Identified key zones for sustainable urban expansion.",
        "Created high-resolution base maps for municipal administration."
      ],
      icon: Layers
    },
    {
      title: "Design of Canteen Building By Using Green Building Project",
      category: "BE Project",
      description: "Sustainable architectural design focusing on energy efficiency and eco-friendly materials.",
      specs: ["Civil Engineering", "Green Building", "AutoCAD", "Sustainability"],
      methodology: "Applied green building principles to design a functional canteen space, optimizing natural light, ventilation, and material usage.",
      outcomes: [
        "Reduced projected energy consumption by 30%.",
        "Incorporated rainwater harvesting and waste management systems.",
        "Achieved compliance with green building certification standards."
      ],
      icon: Building2
    }
  ];

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Journey', href: '#timeline' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Patents', href: '#patents' },
    { name: 'Publications', href: '#publications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 py-2 shadow-sm' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Globe className="text-blue-600" size={20} />
            Dr Manju Kumar P
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
              Resume
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-32 px-8 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="mt-8 px-10 py-4 rounded-full bg-blue-600 text-white text-sm font-bold uppercase tracking-widest">
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-20 pb-10 md:pt-24 md:pb-12 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-4 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-2">
                <MapPin size={12} /> Karnataka, India
              </div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-2 leading-tight">
                Dr Manju Kumar P
              </h1>
              <p className="text-lg md:text-xl font-sans font-medium text-blue-600 mb-2">
                Research Scholar / GIS & Remote Sensing Specialist
              </p>
              <p className="text-base text-slate-500 mb-4 max-w-xl leading-relaxed italic">
                “AI & Geospatial Researcher specializing in Urban Analysis”
              </p>
              <div className="flex flex-wrap gap-2">
                <a href="#contact" className="px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
                  Contact Me
                </a>
                <a href="#projects" className="px-6 py-3 rounded-full border-2 border-slate-200 text-slate-900 text-sm font-bold uppercase tracking-widest hover:border-blue-600 hover:text-blue-600 transition-all">
                  View Projects
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 aspect-square rounded-[3rem] overflow-hidden border border-slate-100 bg-slate-50/50 backdrop-blur-sm flex items-center justify-center">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  className="relative w-64 h-64 border-2 border-blue-200 rounded-full flex items-center justify-center"
                >
                  <div className="absolute inset-0 border border-blue-100 rounded-full scale-125 border-dashed" />
                  <div className="absolute inset-0 border border-blue-50 rounded-full scale-150" />
                  <Globe className="text-blue-600 opacity-40" size={120} strokeWidth={0.5} />
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full shadow-[0_0_20px_rgba(37,99,235,0.5)]" 
                  />
                </motion.div>
                <div className="absolute bottom-12 left-12 right-12 p-6 rounded-2xl bg-white/80 backdrop-blur border border-white shadow-xl">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Research</div>
                      <div className="text-sm font-bold text-slate-900">EfficientNet-B0 Optimization</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "92%" }}
                        transition={{ duration: 2, delay: 1 }}
                        className="h-full bg-blue-600" 
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>ACCURACY</span>
                      <span>92.4%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-10 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <SectionTitle icon={Compass}>About Me</SectionTitle>
            <div className="grid md:grid-cols-5 gap-4 items-center">
              <div className="md:col-span-3">
                <p className="text-base text-slate-600 leading-relaxed mb-1">
                  I am a dedicated Research Scholar specializing in <span className="text-blue-600 font-bold">GIS, Remote Sensing, and Deep Learning</span>. My research focus is on Urban Land Use Classification and Satellite Image Analysis, particularly using CNN models like EfficientNet.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  With over 6 years of experience in the field, I have worked on diverse projects ranging from urban sprawl analysis to environmental monitoring. I am passionate about leveraging geospatial technology to solve complex urban challenges and contribute to sustainable development.
                </p>
              </div>
              <div className="md:col-span-2 grid grid-cols-2 gap-2">
                <div className="p-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <div className="text-2xl font-bold text-blue-600 mb-0.5">6+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Years Exp</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-100 shadow-sm">
                  <div className="text-2xl font-bold text-blue-600 mb-0.5">10+</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Projects</div>
                </div>
                <div className="p-3 rounded-2xl bg-white border border-slate-100 shadow-sm col-span-2">
                  <div className="text-lg font-bold text-blue-600 mb-0.5">PhD</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Research Focus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-10 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle icon={BookOpen}>Education & Certification</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
            {[
              { degree: "PhD", field: "Application of Remote Sensing and GIS", school: "Basaveswar Engineering College, Bagalkot", year: "2018 - 2026" },
              { degree: "M.Tech", field: "Geo-Informatics", school: "Karnataka State Remote Sensing Application Center", year: "2013 - 2015", grade: "71.79%" },
              { degree: "B.E", field: "Civil Engineering", school: "U.B.D.T College of Engineering, Davangere", year: "2009 - 2013", grade: "7.97 CGPA" },
            ].map((edu, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="text-blue-600 font-bold text-lg mb-1">{edu.degree}</div>
                <div className="text-slate-900 font-bold text-sm mb-0.5">{edu.field}</div>
                <div className="text-slate-500 text-xs mb-2">{edu.school}</div>
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <span>{edu.year}</span>
                  {edu.grade && <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{edu.grade}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="py-10 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionTitle icon={BarChart3}>Professional Experience</SectionTitle>
          <div className="max-w-3xl mx-auto">
            {[
              { year: "Jan 2023 - Dec 2025", title: "Senior Research Fellow", org: "University of Agriculture, Dharwad", desc: "Working under REWARD Project. Handling data collection (LRI), ARC-GIS analysis, and preparation of thematic maps for saturation sub-watersheds." },
              { year: "Jan 2021 - Nov 2022", title: "District GIS Expert", org: "Zilla Panchyat, Raichur", desc: "Prepared GIS-based plans for 179 Gram Panchyaths. Executed mapping for election systems, infrastructure, and LULC mapping." },
              { year: "Nov 2017 - Jan 2021", title: "Research Scholar", org: "Basaveshwara Engineering College, Bagalkot", desc: "Conducted research on spatio-temporal changes in landscape transformation and urban growth due to reservoir submergence." },
              { year: "Jan 2017 - Oct 2017", title: "Project Associate", org: "NRDMS, IISc, Bangalore", desc: "Developed Village Information Systems and VIS Atlases for Raichur districts using high-resolution satellite imagery." },
              { year: "Apr 2016 - Dec 2017", title: "Lecturer", org: "B.V.V.S Polytechnic, Bagalkote", desc: "Handled subjects related to Civil Engineering and conducted labs on AutoCAD." },
            ].map((item, idx) => (
              <div key={idx} className="relative pl-10 pb-4 last:pb-0 group">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200 group-last:bg-transparent" />
                <div className="absolute left-0 top-2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-600 ring-4 ring-blue-50" />
                <div className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">{item.year}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-0.5">{item.title}</h3>
                <div className="text-xs font-medium text-slate-500 mb-1">{item.org}</div>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-10 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle icon={Layers}>Software Skills</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
            <SkillCard 
              title="GIS & Mapping" 
              icon={Map}
              skills={['ArcGIS 10.8.2', 'QGIS', 'Spatial Analysis', 'Thematic Mapping', 'ArcSWAT']} 
            />
            <SkillCard 
              title="Design & CAD" 
              icon={Code}
              skills={['AutoCAD', 'Micro Station V8', 'Design & Drafting', 'Green Building Design']} 
            />
            <SkillCard 
              title="Remote Sensing" 
              icon={Globe}
              skills={['Satellite Image Analysis', 'Sentinel-2', 'Landsat', 'FCC Generation', 'Image Enhancement']} 
            />
            <SkillCard 
              title="Hydrology & Analysis" 
              icon={Cpu}
              skills={['Hec-RAS', 'Drainage Extraction', 'DEM Analysis', 'Spatial Interpolation']} 
            />
            <SkillCard 
              title="Programming & Data" 
              icon={BarChart3}
              skills={['Python Language', 'Data Migration', 'Statistical Modeling', 'Excel & PowerPoint']} 
            />
            <SkillCard 
              title="Field & Tools" 
              icon={Compass}
              skills={['Google Earth', 'CLART Application', 'Surveying (Total Station)', 'LRI Data Collection']} 
            />
            <SkillCard 
              title="AI & Development" 
              icon={Database}
              skills={['AI & Deep Learning (CNN)', 'Automation (n8n)', 'System Design', 'Front-end & Back-end', 'Geo-AI']} 
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-10">
        <div className="container mx-auto px-6">
          <SectionTitle icon={Briefcase}>Featured Projects</SectionTitle>
          <div className="grid md:grid-cols-3 gap-2">
            {projects.map((project, idx) => (
              <ProjectCard 
                key={idx}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Patents & Designs Section */}
      <section id="patents" className="py-10 bg-white">
        <div className="container mx-auto px-6">
          <SectionTitle icon={ShieldCheck}>Patents & Designs</SectionTitle>
          <div className="max-w-4xl mx-auto">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck size={100} />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest mb-2">
                  Design Registration • Class 24-02
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1 leading-tight">EYE-FLU DETECTION DEVICE</h3>
                <div className="grid md:grid-cols-2 gap-2 mb-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Design Number</p>
                    <p className="text-base font-mono text-slate-700">469356-001</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-0.5">Registration Date</p>
                    <p className="text-base text-slate-700">August 11, 2025</p>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-2">
                  Certified registration of design for an innovative Eye-Flu Detection Device by the Patent Office, Government of India. This design represents a significant advancement in medical diagnostic hardware, combining AI-driven analysis with accessible screening technology.
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Issued by: The Patent Office, Govt. of India</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-10 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionTitle icon={BookOpen}>Publications & Research</SectionTitle>
          <div className="grid md:grid-cols-2 gap-2">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">Springer Publication (2024)</div>
              <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">Reservoir Induced Spatio-Temporal Changes in Land-Use/Land-Cover Pattern of Bagalkot</h3>
              <p className="text-slate-500 text-xs mb-2 leading-relaxed">Published in Environmental Engineering for Ecosystem Restoration, Springer, Singapore. Co-authored with P. Manju Kumar, V.S. Soraganvi, et al.</p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status: Published</span>
                <a href="https://doi.org/10.1007/978-981-97-0910-6_8" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors">
                  View DOI <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">Journal Paper (2019)</div>
              <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">Use of RS and GIS for Land Use/Land Cover of Historical Badami Town</h3>
              <p className="text-slate-500 text-xs mb-2 leading-relaxed">Published in International Journal of Innovative and Exploring Engineering (IJITEE), Volume-8 Issue-11, September 2019.</p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status: Published</span>
                <a href="#" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors">
                  View Paper <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all md:col-span-2"
            >
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">International Conference (SIIOC 2023)</div>
              <h3 className="text-xl font-bold text-slate-900 mb-1 leading-tight">Assessment Of Lulc, Soil Classification And Cropping Pattern For Pattadakal Microwatershed</h3>
              <p className="text-slate-500 text-xs mb-2 leading-relaxed">Presented at International Conference on Sustainable Infrastructure: Innovations, Opportunities and Challenges at NITK, Surathkal.</p>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status: Presented</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-10 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto rounded-[2rem] bg-blue-600 p-6 md:p-10 text-center text-white shadow-2xl shadow-blue-600/40 relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Let's Connect</h2>
              <p className="text-lg text-blue-100 mb-4 max-w-2xl mx-auto">
                I am open to research collaborations, geospatial consulting, and discussions on AI in urban analysis.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-2">
                <a href="mailto:manjukumarp10@gmail.com" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-blue-600 text-sm font-bold uppercase tracking-widest hover:bg-blue-50 transition-all">
                  <Mail size={18} /> manjukumarp10@gmail.com
                </a>
                <div className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-500 text-white text-sm font-bold uppercase tracking-widest">
                  <MapPin size={18} /> +91 9480111363
                </div>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-700 text-white text-sm font-bold uppercase tracking-widest hover:bg-blue-800 transition-all">
                  <Linkedin size={18} /> LinkedIn Profile
                </a>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-900/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            © 2026 Dr Manju Kumar P. Karnataka, India.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Linkedin size={18} /></a>
            <a href="mailto:manjukumarp10@gmail.com" className="text-slate-400 hover:text-blue-600 transition-colors"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
