import { NavLink } from 'react-router'
import styles from './NavBar.module.css'

const links = [
  {to: '/projects' , label: 'Projects'},
  {to: '/resume' , label: 'Resume'},
  {to: '/education' , label: 'Education'},
  {to: '/contact' , label: 'Contact'},
]

export default function NavBar() {
  return (
    <header className={styles.header}>
    <nav className={styles.nav}>
      <NavLink to="/" end className={styles.brand}>
        Adrian Rich
      </NavLink>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink 
              to={link.to}
              className={({ isActive }) => 
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
    </header>
  )
}
