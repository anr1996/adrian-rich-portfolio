import { useApi } from '../api/useApi.ts'
import type { Certification, Education } from '../api/types.ts'
import { formatDateRange, formatMonthYear } from '../format.ts'
import Card from '../components/Card.tsx'

function educationDates(entry: Education): string {
  if (entry.status === 'ADMITTED') {
    return `Starting ${formatMonthYear(entry.startDate)}`
  }
  return formatDateRange(entry.startDate, entry.endDate)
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
        <Card key={`${entry.institution}-${entry.credential}`}>
          <h3>{entry.credential}</h3>
          <p>{entry.institution}</p>
          <p>{educationDates(entry)}</p>
          {entry.description && <p>{entry.description}</p>}
        </Card>
      ))}
      <h2>Certifications</h2>
      {certifications.data.map((cert) => (
        <Card key={cert.name}>
          <h3>{cert.name}</h3>
          <p>{cert.issuer}</p>
          <p>
            Issued {formatMonthYear(cert.issuedOn)}
            {cert.expiresOn && ` - Expires ${formatMonthYear(cert.expiresOn)}`}
          </p>
        </Card>
      ))}
    </section>
  )
}
