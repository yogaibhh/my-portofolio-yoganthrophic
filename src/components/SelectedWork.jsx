import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import useSpotlight from '../hooks/useSpotlight'
import { workProjects, workContext } from '../data/profile'

/* Client work from the current role. One card per project, and the whole
   card is the link to its case study. The card copy is the problem the
   project solves, never a production figure: see the rules on
   `workProjects` in src/data/profile.js. The highlighted line is `ai`:
   where the AI sits in the project. */
function WorkCard({ project }) {
  const spotlight = useSpotlight()

  return (
    <Link
      to={`/project/${project.slug}`}
      {...spotlight}
      className="card card-hover spotlight ring-gradient group flex h-full flex-col overflow-hidden p-6 no-underline"
    >
      <div className="relative flex h-full flex-col">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="eyebrow">{project.category}</span>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
            <Icon name={project.icon} size={17} />
          </span>
        </div>

        <h3 className="mb-2 font-body text-[17px] font-semibold tracking-normal text-ink">
          {project.title}
        </h3>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">{project.blurb}</p>

        {project.ai && (
          <p className="mb-4 flex items-start gap-2 rounded-lg border border-primary/15 bg-primary/5 px-3 py-2.5 text-[13px] leading-snug text-body">
            <Icon name="spark" size={14} className="mt-0.5 shrink-0 text-primary" />
            <span>
              <span className="sr-only">AI layer: </span>
              {project.ai}
            </span>
          </p>
        )}

        <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Stack">
          {project.tags.map((tag) => (
            <li key={tag} className="chip px-2.5 py-1 text-[11px]">
              {tag}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1.5 border-t border-hairline-soft pt-4 text-sm font-medium text-primary">
          Read the case study
          <Icon
            name="arrowRight"
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  )
}

export default function SelectedWork() {
  return (
    <section id="work" className="section-pad relative isolate overflow-hidden">
      <div className="shell relative z-[1]">
        <SectionHeading
          eyebrow="Selected work"
          title="AI for public-sector systems"
          lede={`LLM features, MCP servers and agents, and the platforms they run on, built as ${workContext.role} at ${workContext.company} (${workContext.period}) for provincial and regency governments. Client names, data and figures stay private.`}
        >
          <Reveal delay={160} className="flex flex-wrap gap-2 text-xs">
            {['LLM apps', 'MCP servers', 'Self-hosted agents', 'Python · FastAPI', 'Keycloak SSO'].map((t) => (
              <span key={t} className="chip px-3 py-1.5 font-medium text-body">
                {t}
              </span>
            ))}
          </Reveal>
        </SectionHeading>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workProjects.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={i * 60} className="h-full">
              <WorkCard project={project} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
