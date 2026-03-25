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
  Phone, 
  Linkedin, 
  Download, 
  ExternalLink, 
  BookOpen, 
  Briefcase, 
  GraduationCap, 
  ChevronRight,
  Globe,
  Compass,
  Menu,
  X,
  LucideIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SectionTitle = ({ children, icon: Icon }: { children: React.ReactNode, icon: LucideIcon }) => (
  <div className="flex items-center gap-4 mb-12">
    <div className="p-3 rounded-full bg-beige-200/50 text-beige-500">
      <Icon size={20} />
    </div>
    <h2 className="text-4xl font-serif italic text-stone-900">{children}</h2>
  </div>
);

const SkillCard = ({ title, skills, icon: Icon }: { title: string, skills: string[], icon: LucideIcon }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 rounded-3xl bg-white border border-stone-100 hover:border-beige-300 transition-all shadow-sm hover:shadow-xl"
  >
    <div className="flex items-center gap-3 mb-6 text-beige-400">
      <Icon size={20} strokeWidth={1.5} />
      <h3 className="font-serif text-xl text-stone-900">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span key={skill} className="px-4 py-1.5 text-xs font-medium rounded-full bg-beige-50 text-stone-600 border border-beige-100">
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const ExperienceItem = ({ title, organization, period, description }: { title: string, organization: string, period: string, description: string[] }) => (
  <div className="relative pl-10 pb-16 border-l border-beige-200 last:pb-0">
    <div className="absolute left-[-6px] top-0 w-3 h-3 rounded-full bg-beige-300 ring-4 ring-white" />
    <div className="mb-2 text-sm font-bold tracking-widest uppercase text-beige-400">{period}</div>
    <h3 className="text-2xl font-serif text-stone-900 mb-1">{title}</h3>
    <div className="text-stone-500 font-medium italic mb-4">{organization}</div>
    <ul className="space-y-3">
      {description.map((item, idx) => (
        <li key={idx} className="text-stone-600 text-sm flex gap-3 leading-relaxed">
          <ChevronRight size={14} className="mt-1 shrink-0 text-beige-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ProjectCard = ({ title, category, description, image }: { title: string, category: string, description: string, image: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative overflow-hidden rounded-[2rem] bg-white border border-stone-100 shadow-sm hover:shadow-2xl transition-all"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="p-8">
      <div className="text-[10px] font-bold text-beige-400 uppercase tracking-[0.2em] mb-3">{category}</div>
      <h3 className="text-2xl font-serif text-stone-900 mb-3 leading-tight">{title}</h3>
      <p className="text-stone-500 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Publications', href: '#publications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-stone-900 selection:bg-beige-200 selection:text-beige-500 font-sans">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#e7d7c1_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-stone-100 py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-8 flex justify-between items-center">
          <div className="text-2xl font-serif italic tracking-tight text-stone-900">
            Manju<span className="text-beige-400">.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400 hover:text-beige-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="px-6 py-2.5 rounded-full bg-stone-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-beige-400 transition-all flex items-center gap-2 shadow-xl shadow-stone-900/10">
              <Download size={14} /> Resume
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
                  className="text-3xl font-serif italic text-stone-900 hover:text-beige-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="mt-8 px-10 py-5 rounded-full bg-stone-900 text-white text-sm font-bold uppercase tracking-widest">
                Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 md:pt-64 md:pb-48 overflow-hidden">
        <div className="container mx-auto px-8 relative z-10">
          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-beige-300" />
                <span className="text-xs font-bold tracking-[0.3em] uppercase text-beige-400">
                  GIS & Remote Sensing Specialist
                </span>
              </div>
              <h1 className="text-6xl md:text-[10rem] font-serif italic tracking-tighter text-stone-900 mb-12 leading-[0.85]">
                Manju <br /> Kumar P
              </h1>
              <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
                <p className="text-xl md:text-2xl font-light text-stone-500 max-w-xl leading-relaxed">
                  PhD Scholar specializing in <span className="text-beige-400 italic">landscape transformation</span> and geospatial analysis.
                </p>
                <div className="flex gap-6">
                  <a href="#contact" className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-stone-900">
                    <span className="w-10 h-10 rounded-full bg-beige-200 flex items-center justify-center group-hover:bg-stone-900 group-hover:text-white transition-all">
                      <ChevronRight size={18} />
                    </span>
                    Contact
                  </a>
                  <a href="#projects" className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-stone-900">
                    <span className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center group-hover:border-beige-400 transition-all">
                      <ExternalLink size={16} />
                    </span>
                    Works
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative Element */}
        <div className="absolute top-1/2 right-0 translate-y-[-50%] w-[800px] h-[800px] bg-beige-100/30 rounded-full blur-3xl -z-10" />
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-beige-50/50">
        <div className="container mx-auto px-8">
          <div className="grid lg:grid-cols-12 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000">
                <img 
                  src="https://picsum.photos/seed/gis-expert/800/1000" 
                  alt="Manju Kumar P" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-beige-200 rounded-full -z-10 blur-2xl opacity-50" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <SectionTitle icon={Compass}>The Journey</SectionTitle>
              <div className="space-y-8">
                <p className="text-2xl font-serif italic text-stone-800 leading-relaxed">
                  "Mapping the intersection of environment and urban growth through advanced geospatial technology."
                </p>
                <p className="text-lg text-stone-500 leading-relaxed">
                  With over <span className="text-stone-900 font-medium">6 years of dedicated research</span> and professional experience, I specialize in deciphering complex spatial patterns. My work bridges the gap between raw satellite data and actionable urban planning insights.
                </p>
                <div className="grid grid-cols-2 gap-10 pt-8 border-t border-beige-200">
                  <div>
                    <div className="text-5xl font-serif text-beige-400 mb-2">06+</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Years of Expertise</div>
                  </div>
                  <div>
                    <div className="text-5xl font-serif text-beige-400 mb-2">PhD</div>
                    <div className="text-xs font-bold uppercase tracking-widest text-stone-400">Research Scholar</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32">
        <div className="container mx-auto px-8">
          <SectionTitle icon={Layers}>Technical Expertise</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard 
              title="GIS Software" 
              icon={Map}
              skills={['ArcGIS 10.8.2', 'QGIS', 'Google Earth', 'CLART']} 
            />
            <SkillCard 
              title="Remote Sensing" 
              icon={Globe}
              skills={['LULC Mapping', 'Image Processing', 'FCC Generation', 'Mosaic Generation']} 
            />
            <SkillCard 
              title="Analysis & Modeling" 
              icon={Database}
              skills={['Spatial Analysis', 'ArcSWAT', 'HEC-RAS', 'Watershed Management']} 
            />
            <SkillCard 
              title="Technical Skills" 
              icon={Code}
              skills={['AutoCAD', 'Python (Learning)', 'Thematic Mapping', 'Database Management']} 
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 bg-beige-50/50">
        <div className="container mx-auto px-8">
          <SectionTitle icon={Briefcase}>Professional Path</SectionTitle>
          <div className="max-w-4xl mx-auto">
            <ExperienceItem 
              title="Senior Research Fellow"
              organization="University of Agriculture, Dharwad (under Reward Project)"
              period="Jan 2023 – Dec 2025"
              description={[
                "Preparation of Soil Maps, Spatial Interpolation, and Overlay Analysis.",
                "Automation of English, Fertility, and Suitability Maps.",
                "Data Migration of Sujal-3 and WDPD projects to LRI Web Portal."
              ]}
            />
            <ExperienceItem 
              title="District GIS Expert"
              organization="Zilla Panchayat, Raichur"
              period="Jan 2021 – Nov 2022"
              description={[
                "Completed GIS Based Action Plan for 179 Gram Panchyaths.",
                "Identifying Natural Resource Management (NRM) works.",
                "All Department mapping including Election, Infrastructure, and Crime mapping.",
                "Preparation of Gram Panchyath Atlas and Digital Tourism Atlas."
              ]}
            />
            <ExperienceItem 
              title="Research Scholar"
              organization="Basaveshwar Engineering College, Bagalkot"
              period="Nov 2017 – Jan 2021"
              description={[
                "Research on Reservoir-induced Spatio-temporal changes.",
                "Conducted GIS Analysis of Krishna river flood-affected houses.",
                "Organized IIRS Outreach Programmes on RS and GIS applications."
              ]}
            />
            <ExperienceItem 
              title="Project Associate"
              organization="NRDMS, Bangalore"
              period="Jan 2017 – Oct 2017"
              description={[
                "Developed Village Information Systems using high-resolution satellite imagery.",
                "Extensive field verification and validation of cadastral maps."
              ]}
            />
            <ExperienceItem 
              title="Lecturer"
              organization="BVVS Polytechnic, Bagalkot"
              period="April 2016 – Dec 2017"
              description={[
                "Handled subjects related to Civil Engineering.",
                "Conducted labs on AutoCAD and guided GIS software projects."
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32">
        <div className="container mx-auto px-8">
          <SectionTitle icon={Map}>Selected Works</SectionTitle>
          <div className="grid md:grid-cols-3 gap-12">
            <ProjectCard 
              title="PhD: Reservoir-induced Landscape Transformation"
              category="PhD Research"
              description="Analyzing spatio-temporal changes and urban growth in Bagalkote District using Remote Sensing and GIS (1989-2019)."
              image="https://picsum.photos/seed/reservoir/800/600"
            />
            <ProjectCard 
              title="Smart City Planning for Badami Town"
              category="M.Tech Project"
              description="Using Geo-informatics for urban planning and heritage site assessment in the historic town of Badami."
              image="https://picsum.photos/seed/smartcity/800/600"
            />
            <ProjectCard 
              title="Green Building Design Project"
              category="B.E Project"
              description="Design and analysis of sustainable building structures focusing on environmental impact reduction."
              image="https://picsum.photos/seed/greenbuilding/800/600"
            />
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-32 bg-beige-50/50">
        <div className="container mx-auto px-8">
          <SectionTitle icon={BookOpen}>Academic Contributions</SectionTitle>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 rounded-[2.5rem] bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-[10px] font-bold text-beige-400 uppercase tracking-[0.2em] mb-4">Springer Book Chapter (2024)</div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4 leading-tight">Reservoir Induced Spatio-Temporal Changes in Land-Use/Land-Cover Pattern of Bagalkot</h3>
              <p className="text-stone-500 text-sm mb-8 leading-relaxed">Published in Environmental Engineering for Ecosystem Restoration, Springer, Singapore.</p>
              <a href="https://doi.org/10.1007/978-981-97-0910-6_8" target="_blank" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-900 hover:text-beige-400 transition-colors">
                Read Publication <ExternalLink size={14} />
              </a>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="p-10 rounded-[2.5rem] bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="text-[10px] font-bold text-beige-400 uppercase tracking-[0.2em] mb-4">IJITEE Journal (2019)</div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4 leading-tight">Use of RS and GIS for Land Use/Land Cover of Historical Badami Town</h3>
              <p className="text-stone-500 text-sm mb-8 leading-relaxed">International Journal of Innovative and Exploring Engineering (IJITEE), Volume-8 Issue-11.</p>
              <a href="#" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-900 hover:text-beige-400 transition-colors">
                Read Publication <ExternalLink size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32">
        <div className="container mx-auto px-8 text-center">
          <SectionTitle icon={Mail}>Let's Connect</SectionTitle>
          <div className="max-w-4xl mx-auto">
            <p className="text-3xl font-serif italic text-stone-500 mb-20 leading-relaxed">
              "Open for research collaborations, GIS consulting, and technical discussions."
            </p>
            <div className="grid md:grid-cols-3 gap-12">
              <a href="mailto:manjukumarpalled@gmail.com" className="group">
                <div className="w-20 h-20 rounded-full bg-beige-100 flex items-center justify-center mx-auto mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <Mail size={28} strokeWidth={1.5} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Email</div>
                <div className="text-stone-900 font-medium break-all">manjukumarpalled@gmail.com</div>
              </a>
              <a href="tel:+919480111363" className="group">
                <div className="w-20 h-20 rounded-full bg-beige-100 flex items-center justify-center mx-auto mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <Phone size={28} strokeWidth={1.5} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">Phone</div>
                <div className="text-stone-900 font-medium">+91 9480111363</div>
              </a>
              <a href="#" className="group">
                <div className="w-20 h-20 rounded-full bg-beige-100 flex items-center justify-center mx-auto mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <Linkedin size={28} strokeWidth={1.5} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-stone-400 mb-1">LinkedIn</div>
                <div className="text-stone-900 font-medium">Manju Kumar P</div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-beige-100 bg-white">
        <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-2xl font-serif italic tracking-tight text-stone-900">
            Manju<span className="text-beige-400">.</span>
          </div>
          <div className="text-stone-400 text-xs font-medium uppercase tracking-widest">
            © 2026 Manju Kumar P. All rights reserved.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-stone-400 hover:text-beige-400 transition-colors"><Linkedin size={18} /></a>
            <a href="mailto:manjukumarpalled@gmail.com" className="text-stone-400 hover:text-beige-400 transition-colors"><Mail size={18} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
