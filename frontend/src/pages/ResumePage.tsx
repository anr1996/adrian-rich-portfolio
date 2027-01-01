import { useApi } from '../api/useApi.ts'
import type { Experience, Skill } from '../api/types.ts'
import { formatDateRange } from '../format.ts'
import Card from '../components/Card.tsx'
import Tags from '../components/Tags.tsx'

function groupByCategory(skills: Skill[]): Map<string, string[]> {
  const groups = new Map<string, string[]>()
  for (const skill of skills) {
    const names = groups.get(skill.category) ?? []
    names.push(skill.name)
    groups.set(skill.category, names)
  }
  return groups
}

export default function ResumePage() {
  const experience = useApi<Experience[]>('/api/experience')
  const skills = useApi<Skill[]>('/api/skills')

  if (experience.status === 'loading' || skills.status === 'loading') {
    return <p>Loading...</p>
  }

  if (experience.status === 'error' || skills.status === 'error') {
    return <p role="alert">Could not load the resume. Please try again later.</p>
  }

  const skillGroups = groupByCategory(skills.data)

  return (
    <section>
      <h1>Resume</h1>
      <p>
        <a href="/adrian-rich-resume.pdf" download>
          Download resume (PDF)
        </a>
      </p>
      <h2>Experience</h2>
      {experience.data.map((job) => (
        <Card key={`${job.organization}-${job.title}-${job.startDate}`}>
        <h3>{job.title}</h3>
        <p>
          {job.organization}
          {job.location && `, ${job.location}`}
        </p>
        <p>{formatDateRange(job.startDate, job.endDate)}</p>
        {job.bullets.length > 0 && (
          <ul>
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
        </Card>
      ))}
      <h2>Skills</h2>
      {Array.from(skillGroups, ([category, names]) => (
        <Card key={category}>
          <h3>{category}</h3>
          <Tags items={names} label={category} />
        </Card>
      ))}
    </section>
  )
}
