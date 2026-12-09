import type { Metadata } from 'next'
import { profile, skills } from '../data/profile'

export const metadata: Metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <div className="container-page max-w-3xl pt-16">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-fg/85">
        <p>
          I&apos;m a software development intern at Leadership Reality, building core features for
          enterprise applications used by healthcare and legal professionals. I work across
          full-stack development, cloud infrastructure, authentication and secure data workflows.
        </p>
        <p>
          I&apos;m pursuing a Bachelor of Computer Science with a minor in Organizational Leadership at
          Western Kentucky University. I care about building applications that scale, getting
          security right, and learning new technologies along the way.
        </p>
      </div>

      <section className="mt-14">
        <h2 className="eyebrow">Experience</h2>
        <div className="card mt-4 p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold">Software Development Intern</h3>
            <p className="text-sm text-muted">Jul 2025 – Present · Hybrid</p>
          </div>
          <p className="text-sm text-muted">Leadership Reality</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg/85 marker:text-muted">
            <li>Enhanced the front-end architecture of a healthcare case-management platform using React (TypeScript) and Fluent UI.</li>
            <li>Implemented secure authentication flows with Azure AD and MSAL.</li>
            <li>Developed dynamic web-component loading, group-based RBAC and centralized audit logging.</li>
            <li>Worked on a FastAPI + PostgreSQL attorney database with CRUD APIs and rate-limited secure endpoints.</li>
            <li>Built and deployed cloud services for healthcare clients on Microsoft Azure, including AI-assisted document workflows, with a focus on secure handling of sensitive data.</li>
          </ul>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="eyebrow">Education</h2>
        <div className="card mt-4 p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold">Bachelor of Computer Science</h3>
            <p className="text-sm text-muted">2023 – 2027</p>
          </div>
          <p className="text-sm text-muted">Western Kentucky University · Minor in Organizational Leadership</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="eyebrow">Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="tag text-sm">{skill}</span>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="eyebrow">Contact</h2>
        <p className="mt-4 text-fg/85">
          Always open to talking about new projects, ideas, or opportunities.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary">Email me</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">LinkedIn</a>
        </div>
      </section>
    </div>
  )
}
