import { useApi } from '../api/useApi.ts'
import type { Certification, Education } from '../api/types.ts'
import { formatMonthYear } from '../format.ts'

function educationDates(entry: Education): string {
  const start = formatMonthYear(entry.startDate)
  if (entry.status === 'ADMITTED') {
    return `Starting ${start}`
  }
  const end = entry.endDate ? formatMonthYear(entry.endDate) : 'Present'
  return `${start} - ${end}`
}

export default function EducationPage() {
  const education = useApi<Education[]>('/api/education')
  const certifications = useApi<Certification[]>('/api/certifications')

  if (education.status === 'loading' || certifications.status === 'loading') {
    return <p>Loading...</p>
  }

  if (education.status === 'error' || certifications.status === 'error') {
    return <p role="alert">Could not load education. Please try again later.</p>
  }

  return (
    <section>
      <h1>Education</h1>
      <h2>Degrees</h2>
      {education.data.map((entry) => (
        <article key={`${entry.institution}-${entry.credential}`}>
          <h3>{entry.credential}</h3>
          <p>{entry.institution}</p>
          <p>{educationDates(entry)}</p>
          {entry.description && <p>{entry.description}</p>}
        </article>
      ))}
      <h2>Certifications</h2>
      <ul>
        {certifications.data.map((cert) => (
          <li key={cert.name}>
            {cert.name}, {cert.issuer}. Issued {formatMonthYear(cert.issuedOn)} 
            {cert.expiresOn && `. Expires ${formatMonthYear(cert.expiresOn)}`}
          </li>
        ))}
      </ul>
    </section>
  )
}
