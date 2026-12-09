import Link from 'next/link'
import { projects } from './data/projects'
import { profile } from './data/profile'
import ProjectCard from './components/ProjectCard'

export default function Home() {
  const featured = projects.filter((p) => p.featured)

  return (
    <>
      <section className="container-page pb-16 pt-20 sm:pt-28">
        <p className="eyebrow">{profile.title}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          Hi, I&apos;m {profile.name.split(' ')[0]}.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn-primary">View projects</Link>
          <a href={`mailto:${profile.email}`} className="btn-secondary">Get in touch</a>
        </div>
      </section>

      <section className="container-page">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold tracking-tight">Featured work</h2>
          <Link href="/projects" className="text-sm text-muted hover:text-fg">
            All projects →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </>
  )
}
