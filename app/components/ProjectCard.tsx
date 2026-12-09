import Link from 'next/link'
import Image from 'next/image'
import type { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const cover = project.coverUrl || project.imageUrls?.[0] || project.imageUrl

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card group flex flex-col overflow-hidden transition-colors hover:border-muted"
    >
      {cover ? (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg">
          <Image
            src={cover}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] items-center justify-center border-b border-line bg-gradient-to-br from-accent/15 to-accent/5">
          <span className="text-2xl font-semibold tracking-tight text-accent">{project.title}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold tracking-tight group-hover:text-accent">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{project.description}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
      </div>
    </Link>
  )
}
