import type { Metadata } from 'next'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export const metadata: Metadata = { title: 'Projects' }

export default function ProjectsPage() {
  return (
    <section className="container-page pt-16">
      <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Apps, tools and coursework I&apos;ve built, from shipped products to class projects.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
