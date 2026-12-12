import { NavLink } from 'react-router'

const links = [
  {to: '/projects' , label: 'Projects'},
  {to: '/resume' , label: 'Resume'},
  {to: '/education' , label: 'Education'},
  {to: '/contact' , label: 'Contact'},
]

export default function NavBar() {
  return (
    <header>
    <nav>
      <NavLink to="/" end>
        Adrian Rich
      </NavLink>
      <ul>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to}>{link.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
    </header>
  )
}
