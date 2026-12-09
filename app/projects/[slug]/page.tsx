import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '../../data/projects'
import ImageSlideshow from '../../components/ImageSlideshow'
import PhoneGallery from '../../components/PhoneGallery'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.slug === params.slug)
  return project ? { title: project.title, description: project.description } : {}
}

const categoryLabel: Record<string, string> = {
  web: 'Web',
  mobile: 'Mobile',
  api: 'API',
  desktop: 'Desktop',
  other: 'Systems',
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug)
  if (!project) notFound()

  const images = project.imageUrls || (project.imageUrl ? [project.imageUrl] : [])

  return (
    <article className="container-page max-w-3xl pt-12">
      <Link href="/projects" className="text-sm text-muted hover:text-fg">
        ← All projects
      </Link>

      <header className="mt-6">
        <p className="eyebrow">{categoryLabel[project.category] ?? project.category}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.description}</p>
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Visit site
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                View code
              </a>
            )}
          </div>
        )}
      </header>

      {images.length > 0 && (
        <div className="mt-10">
          {project.category === 'mobile' ? (
            <PhoneGallery images={images} title={project.title} />
          ) : (
            <ImageSlideshow images={images} title={project.title} />
          )}
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Overview</h2>
        <p className="mt-3 leading-relaxed text-fg/85">{project.longDescription}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Built with</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag text-sm">{tech}</span>
          ))}
        </div>
      </section>
    </article>
  )
}
