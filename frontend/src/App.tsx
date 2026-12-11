import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.tsx'
import ProjectsPage from './pages/ProjectsPage.tsx'
import ResumePage from './pages/ResumePage.tsx'
import EducationPage from './pages/EducationPage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'

function App() {
  return (
    <Routes>
      <Route path ="/" element={<HomePage />} />
      <Route path ="/projects" element={<ProjectsPage />} />
      <Route path ="/resume" element={<ResumePage />} />
      <Route path ="/education" element={<EducationPage />} />
      <Route path ="contact" element={<ContactPage />} />
      <Route path ="*" element={<NotFoundPage />} />
    </Routes>
  )

}

export default App
