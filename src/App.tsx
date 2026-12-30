import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronUp,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  MonitorCog,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react'
import { ContactForm } from './components/ContactForm'
import { Navbar } from './components/Navbar'
import { ProjectCard, type Project } from './components/ProjectCard'
import { SectionHeading } from './components/SectionHeading'

const email = 'bethaleelalakshmiteja@gmail.com'
const github = 'https://github.com/Leela7482'
const linkedin = 'https://www.linkedin.com/in/leela-lakshmi-teja-betha-155985379'
const publicAssetUrl = (asset: string) => `${import.meta.env.BASE_URL}${asset}`

const projects: Project[] = [
  {
    title: 'AI Road Damage Detection Using YOLOv8',
    description: 'An AI-powered application that uses computer vision to identify and visualize road damage, including potholes and cracks.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'HTML', 'CSS', 'JavaScript', 'MongoDB'],
    icon: MonitorCog,
    color: 'icon-violet',
    visual: 'visual-road',
  },
  {
    title: 'SmartWaste AI',
    description: 'An image-based waste classification project designed to support more thoughtful and effective waste segregation.',
    technologies: ['Python', 'AI', 'Deep Learning', 'Computer Vision'],
    icon: Sparkles,
    color: 'icon-mint',
    visual: 'visual-waste',
  },
  {
    title: 'MailMind AI',
    description: 'An intelligent email assistant that sorts messages into Urgent, Reply Now, Read Later, and Ignore categories.',
    technologies: ['Python', 'Flask', 'MongoDB', 'AI', 'React'],
    icon: Mail,
    color: 'icon-blue',
    visual: 'visual-mail',
  },
  {
    title: 'Automatic Smart Escalator',
    description: 'An embedded systems project that uses sensors to detect human presence and control escalator operation.',
    technologies: ['Arduino', 'IR Sensors', 'Embedded C', 'Relay Module', 'DC Motor'],
    icon: Cpu,
    color: 'icon-amber',
    visual: 'visual-circuit',
  },
]

type SkillCategory = {
  title: string
  icon: LucideIcon
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  { title: 'Programming', icon: Code2, skills: ['Python', 'C', 'Java'] },
  { title: 'AI & Computer Vision', icon: BrainCircuit, skills: ['Machine Learning', 'YOLOv8', 'OpenCV'] },
  { title: 'Tools & Technologies', icon: MonitorCog, skills: ['Git', 'GitHub', 'Linux', 'Flask', 'MongoDB'] },
  { title: 'Electronics', icon: Cpu, skills: ['Arduino', 'Embedded Systems', 'Circuit Designing'] },
]

const experiences = [
  {
    role: 'AI/ML Intern',
    organization: 'IIT Tirupati Technical Innovation Hub',
    duration: 'May 2026 — June 2026',
    description: 'Worked on an AI-based road damage detection project using YOLOv8. Explored computer vision techniques for identifying potholes and different road crack categories.',
    current: false,
  },
  {
    role: 'Learning Experience',
    organization: 'Technical Hub',
    duration: 'May 2025 — December 2025',
    description: 'Gained learning experience in Linux and embedded systems.',
    current: false,
  },
]

const education = [
  {
    qualification: 'B.Tech',
    subject: 'Artificial Intelligence and Machine Learning',
    institution: 'Kakinada Institute of Engineering and Technology',
    result: 'Current score: 7.9',
    icon: BrainCircuit,
    current: true,
  },
  {
    qualification: 'Diploma',
    subject: 'Completed in 2025',
    institution: '',
    result: 'Score: 85%',
    icon: GraduationCap,
    current: false,
  },
  {
    qualification: 'Class X',
    subject: 'Andhra Pradesh Board · Completed in 2022',
    institution: '',
    result: 'Score: 76%',
    icon: BookOpen,
    current: false,
  },
]

const highlights = [
  { icon: BrainCircuit, title: 'AI with purpose', text: 'Exploring practical uses of AI and machine learning.' },
  { icon: Code2, title: 'Learning by building', text: 'Turning new ideas into hands-on projects and experiments.' },
  { icon: Lightbulb, title: 'Curious by nature', text: 'Always ready to explore emerging technologies.' },
]

const achievements = [
  { title: 'IBM Hackathon', detail: 'A learning and collaborative problem-solving experience.', icon: Sparkles, label: 'Participation' },
  { title: 'Scholarships', detail: 'Received scholarships during B.Tech and school.', icon: Award, label: 'Recognition' },
  { title: 'Linux Certification', detail: 'Linux certification — certificate image can be added here.', icon: Code2, label: 'Certificate' },
  { title: 'Machine Learning Hackathon', detail: 'Participation in a machine learning hackathon.', icon: BrainCircuit, label: 'Participation' },
  { title: 'Bootcamp', detail: 'Bootcamp participation — certificate image can be added here.', icon: BookOpen, label: 'Certificate' },
  { title: 'C Essentials', detail: 'C Essentials — certificate image can be added here.', icon: Code2, label: 'Certificate' },
  { title: 'AI Hackathon', detail: 'Participation in an AI hackathon.', icon: Sparkles, label: 'Participation' },
  { title: 'Internship Completion', detail: 'AI/ML internship at IIT Tirupati Technical Innovation Hub.', icon: Check, label: 'Experience' },
]

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [selectedProject])

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability-pill"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="availability-dot" /> Open to learning &amp; opportunities
            </motion.div>
            <motion.p className="hero-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
              Leela Lakshmi Teja Betha
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.7 }}>
              Building Intelligent<br className="desktop-break" /> Solutions with <span>AI &amp; Technology</span>
            </motion.h1>
            <motion.p className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
              AI &amp; Machine Learning Student <span>·</span> Aspiring AI Engineer
            </motion.p>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
              Curious about what intelligent technology can do, I enjoy exploring AI, machine learning, and computer vision—and building practical solutions for real-world challenges.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={16} /></a>
              <a
                className="button button-secondary"
                href={publicAssetUrl('Leela-Lakshmi-Teja-Betha-Resume.pdf')}
                download="Leela-Lakshmi-Teja-Betha-Resume.pdf"
              >
                Download resume <ArrowDownToLine size={16} />
              </a>
              <a className="button button-quiet" href="#contact">Contact me <Mail size={16} /></a>
            </motion.div>
            <div className="hero-socials" aria-label="Social links">
              <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
              <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
              <a href={`mailto:${email}`} aria-label="Send email"><Mail size={18} /></a>
              <span className="social-divider" />
              <span className="hero-location"><MapPin size={14} /> Andhra Pradesh, India</span>
            </div>
          </div>

          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="portrait-halo" />
            <div className="portrait-frame">
              <img
                src={publicAssetUrl('profile.jpg')}
                alt="Portrait of Leela Lakshmi Teja Betha"
                onError={(event) => {
                  event.currentTarget.onerror = null
                  event.currentTarget.src = publicAssetUrl('profile-placeholder.svg')
                  event.currentTarget.alt = 'Abstract portrait placeholder for Leela Lakshmi Teja Betha'
                }}
              />
              <div className="portrait-label"><span className="availability-dot" /> AI · ML · Computer Vision</div>
            </div>
            <div className="float-note float-note-top"><span className="float-note-icon"><BrainCircuit size={18} /></span><span><b>Curious mind</b><small>Always learning</small></span></div>
            <div className="float-note float-note-bottom"><span className="float-note-icon"><Code2 size={18} /></span><span><b>Built with purpose</b><small>Ideas into projects</small></span></div>
            <span className="hero-spark spark-one">✳</span>
            <span className="hero-spark spark-two">✦</span>
          </motion.div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section-wrap section-block section-tint" id="about">
          <SectionHeading eyebrow="A little about me" title="Curiosity, code & meaningful ideas." />
          <div className="about-layout">
            <motion.div className="about-copy" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="lead-copy">I’m an Artificial Intelligence and Machine Learning student who enjoys making technology useful, approachable, and grounded in real needs.</p>
              <p>I’m especially interested in practical applications of AI, Python, and computer vision. Through project work and hands-on learning, I’m building my skills one thoughtful experiment at a time.</p>
              <p>I bring a learning mindset, a curiosity for emerging technologies, and a willingness to take on new challenges—whether that means writing code, exploring an idea, or working with hardware.</p>
              <div className="about-location"><MapPin size={16} /> Based in Andhra Pradesh, India</div>
            </motion.div>
            <div className="highlight-grid">
              {highlights.map(({ icon: Icon, title, text }, index) => (
                <motion.article className="highlight-card glass-card" key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                  <span className="highlight-icon"><Icon size={19} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading eyebrow="What I work with" title="Technical toolkit." description="A growing set of tools and technologies I use to explore, build, and learn." centered />
          <div className="skills-grid">
            {skillCategories.map(({ title, icon: Icon, skills }, index) => (
              <motion.article className="skill-card glass-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
                <span className="skill-icon"><Icon size={21} /></span>
                <h3>{title}</h3>
                <div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block section-tint" id="projects">
          <SectionHeading eyebrow="Selected work" title="Projects with a purpose." description="Ideas explored through AI, software, and hands-on engineering." />
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.title} project={project} onView={setSelectedProject} />)}
          </div>
          <p className="project-footnote">Project buttons open details or my GitHub profile. Individual repository links were not provided.</p>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading eyebrow="Where I’ve learned" title="Experience & exploration." />
          <div className="timeline">
            {experiences.map((item, index) => (
              <motion.article className="timeline-item" key={item.organization} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
                <span className="timeline-marker">{index === 0 ? <BrainCircuit size={17} /> : <MonitorCog size={17} />}</span>
                <div className="timeline-card glass-card">
                  <div className="timeline-meta"><span>{item.duration}</span><span className="timeline-type">{index === 0 ? 'Internship' : 'Learning'}</span></div>
                  <h3>{item.role}</h3>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block section-tint" id="education">
          <SectionHeading eyebrow="The learning journey" title="Education." />
          <div className="education-grid">
            {education.map(({ qualification, subject, institution, result, icon: Icon, current }) => (
              <motion.article className={`education-card glass-card ${current ? 'education-current' : ''}`} key={qualification} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <span className="education-icon"><Icon size={21} /></span>
                {current && <span className="current-label">Current</span>}
                <h3>{qualification}</h3>
                <p className="education-subject">{subject}</p>
                {institution && <p className="education-institution">{institution}</p>}
                <div className="education-result">{result}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="achievements">
          <SectionHeading eyebrow="Milestones & learning" title="Experiences that keep me growing." description="Participation, learning, and recognition along the way." centered />
          <div className="achievement-grid">
            {achievements.map(({ title, detail, icon: Icon, label }, index) => (
              <motion.article className="achievement-card glass-card" key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 4) * 0.06 }}>
                <span className="achievement-icon"><Icon size={18} /></span>
                <span className="achievement-label">{label}</span>
                <h3>{title}</h3>
                <p>{detail}</p>
                {(label === 'Certificate') && <span className="certificate-placeholder">Certificate image placeholder</span>}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block section-tint contact-section" id="contact">
          <div className="contact-intro">
            <SectionHeading eyebrow="Get in touch" title="Let’s Connect and Build Something Amazing" description="Have an idea, an opportunity, or just want to talk about technology? I’d love to hear from you." />
            <div className="contact-links">
              <a href={`mailto:${email}`}><span className="contact-link-icon"><Mail size={18} /></span><span><small>Email</small><b>{email}</b></span><ArrowUpRight size={16} /></a>
              <a href={github} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Github size={18} /></span><span><small>GitHub</small><b>github.com/Leela7482</b></span><ExternalLink size={15} /></a>
              <a href={linkedin} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Linkedin size={18} /></span><span><small>LinkedIn</small><b>Leela Lakshmi Teja Betha</b></span><ExternalLink size={15} /></a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand-block">
            <a className="brand" href="#home">Leela</a>
            <p>Learning today. Building a more intelligent tomorrow.</p>
          </div>
          <div className="footer-nav" aria-label="Footer navigation">
            <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
          </div>
          <div className="footer-socials">
            <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={`mailto:${email}`} aria-label="Email"><Mail size={17} /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Leela Lakshmi Teja Betha. All rights reserved.</span><a href="#home">Back to top <ChevronUp size={14} /></a></div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null)
          }}>
            <motion.section className="project-modal glass-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.2 }}>
              <button className="modal-close" type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={19} /></button>
              <span className="eyebrow">Project overview</span>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <h3>Technologies explored</h3>
              <div className="tag-list">{selectedProject.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
              <p className="modal-note">A project repository link has not been provided yet.</p>
              <a className="button button-secondary modal-github" href={github} target="_blank" rel="noreferrer">Visit GitHub profile <Github size={16} /></a>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
