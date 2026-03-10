import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import SearchBar from './components/SearchBar.jsx'
import ProjectList from './components/ProjectList.jsx'
import ProjectForm from './components/ProjectForm.jsx'

// Initial list of projects to populate the app on load
const initialProjects = [
  {
    id: 1,
    title: 'Brand Identity Refresh',
    client: 'Aurora Studio',
    category: 'Branding',
    description:
      'A complete visual identity refresh including logo, typography, and a flexible design system for digital and print.',
    technologies: ['Figma', 'Illustrator', 'Photoshop'],
    dateCompleted: '2025-09-12',
    link: '#',
  },
  {
    id: 2,
    title: 'Minimalist Portfolio Website',
    client: 'Freelance Art Director',
    category: 'Web Design',
    description:
      'Single-page portfolio site with case studies, responsive layout, and a CMS-ready component structure.',
    technologies: ['React', 'Vite', 'CSS Grid'],
    dateCompleted: '2025-06-03',
    link: '#',
  },
  {
    id: 3,
    title: 'Product Launch Campaign',
    client: 'Northwind Labs',
    category: 'Campaign',
    description:
      'Cross-channel digital launch with social content, landing pages, and performance-focused creatives.',
    technologies: ['After Effects', 'Figma', 'Notion'],
    dateCompleted: '2025-11-21',
    link: '#',
  },
]

function App() {
  // State for the list of projects
  const [projects, setProjects] = useState(initialProjects)
  // State for the search term
  const [searchTerm, setSearchTerm] = useState('')

  // Handler to add a new project to the list
  const handleAddProject = (project) => {
    setProjects((prev) => [
      {
        ...project,
        id: Date.now(), // Generate a unique ID based on current timestamp
      },
      ...prev, // Add to the beginning of the list
    ])
  }

  // Handler for search input changes
  const handleSearchChange = (value) => {
    setSearchTerm(value)
  }

  // Memoized filtered projects based on search term
  // This optimizes performance by only recalculating when projects or searchTerm changes
  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return projects

    return projects.filter((project) => {
      // Create a searchable string from project fields
      const haystack = [
        project.title,
        project.client,
        project.category,
        project.description,
        ...(project.technologies || []),
      ]
        .join(' ')
        .toLowerCase()

      // Check if the query is included in the searchable string
      return haystack.includes(query)
    })
  }, [projects, searchTerm])

  return (
    <div className="app">
      <Header />

      <main className="layout">
        <section className="layout-main">
          <SearchBar value={searchTerm} onChange={handleSearchChange} />
          <ProjectList projects={filteredProjects} />
        </section>

        <aside className="layout-sidebar">
          <ProjectForm onAddProject={handleAddProject} />
        </aside>
      </main>
    </div>
  )
}

export default App
