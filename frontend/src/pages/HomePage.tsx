import { useApi } from '../api/useApi.ts'
import type { Link, Profile } from '../api/types.ts'

export default function HomePage() {
  const profile = useApi<Profile>('/api/profile')
  const links = useApi<Link[]>('/api/links')

  if (profile.status === 'loading') {
    return <p>Loading...</p>
  }

  if (profile.status === 'error') {
    return <p role="alert">Could not load the profile. Please try again later.</p>
  }

  const { fullName, headline, location, bio } = profile.data
  const paragraphs = bio.split('\n').filter((line) => line.trim() !== '')

  return (
    <section>
    <h1>{fullName}</h1>
    <p>{headline}</p>
    {location && <p>{location}</p>}
    {paragraphs.map((paragraph) => (
    <p key={paragraph}>{paragraph}</p>
    ))}
    {links.status === 'success' && (
      <ul>
        {links.data.map((link) => (
         <li key={link.url}>
          <a href={link.url} target="_blank" rel="noopener noreferer">
           {link.label}
          </a> 
         </li>  
        ))}
      </ul>
    )}
    </section>
  )
}


