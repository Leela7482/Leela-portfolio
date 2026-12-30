import { motion } from 'framer-motion'
import { ArrowUpRight, Github, type LucideIcon } from 'lucide-react'

export type Project = {
  title: string
  description: string
  technologies: string[]
  icon: LucideIcon
  color: string
  visual: string
}

type ProjectCardProps = {
  project: Project
  onView: (project: Project) => void
}

export function ProjectCard({ project, onView }: ProjectCardProps) {
  const Icon = project.icon

  return (
    <motion.article
      className="project-card glass-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -5 }}
    >
      <div className={`project-art ${project.visual}`}>
        <div className="art-glow" />
        <div className={`art-icon ${project.color}`}><Icon size={30} strokeWidth={1.6} /></div>
        <span className="art-caption">{project.title}</span>
        <span className="art-orbit art-orbit-one" />
        <span className="art-orbit art-orbit-two" />
      </div>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        <div className="project-actions">
          <button type="button" className="text-link" onClick={() => onView(project)}>
            View project <ArrowUpRight size={15} />
          </button>
          <a
            className="icon-link"
            href="https://github.com/Leela7482"
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit GitHub profile for ${project.title}`}
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
