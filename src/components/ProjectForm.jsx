import React, { useState } from 'react'

// Initial state for the form
const initialFormState = {
  title: '',
  client: '',
  category: '',
  description: '',
  technologies: '',
  dateCompleted: '',
  link: '',
}

function ProjectForm({ onAddProject }) {
  const [form, setForm] = useState(initialFormState)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle input changes by updating the form state
  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault()
    // Validate required fields
    if (!form.title.trim() || !form.description.trim()) {
      return
    }

    setIsSubmitting(true)

    // Prepare the project object from form data
    const newProject = {
      title: form.title.trim(),
      client: form.client.trim(),
      category: form.category || 'Project',
      description: form.description.trim(),
      // Split technologies by comma, trim, and filter out empty strings
      technologies: form.technologies
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      dateCompleted: form.dateCompleted || '',
      link: form.link.trim(),
    }

    // Call the parent handler to add the project
    onAddProject(newProject)
    // Reset form and submission state
    setForm(initialFormState)
    setIsSubmitting(false)
  }

  // Handle form reset
  const handleReset = () => {
    setForm(initialFormState)
  }

  // Disable submit button if required fields are empty or currently submitting
  const isSubmitDisabled = isSubmitting || !form.title.trim() || !form.description.trim()

  return (
    <section className="form-card" aria-label="Add new project">
      <div className="form-header">
        <div>
          <div className="form-title">Add a new project</div>
          <p className="form-subtitle">
            Capture the essentials of your latest work. New projects appear instantly in the list.
          </p>
        </div>
        <div className="pill">
          <span className="pill-dot" />
          Live editor
        </div>
      </div>

      <form onSubmit={handleSubmit} onReset={handleReset}>
        <div className="form-grid">
          <div className="field required form-grid-full">
            <div className="field-label-row">
              <label htmlFor="title">Project title</label>
              <span className="field-hint">Displayed prominently in the list</span>
            </div>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Modular Design System for Aurora Studio"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="client">Client / brand</label>
            </div>
            <input
              id="client"
              name="client"
              type="text"
              placeholder="e.g. Aurora Studio"
              value={form.client}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="category">Category</label>
            </div>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              <option value="Web Design">Web design</option>
              <option value="Branding">Branding</option>
              <option value="Campaign">Campaign</option>
              <option value="Product">Product</option>
              <option value="Exploration">Exploration</option>
            </select>
          </div>

          <div className="field required form-grid-full">
            <div className="field-label-row">
              <label htmlFor="description">Short project summary</label>
              <span className="field-hint">1–2 sentences describing scope and impact</span>
            </div>
            <textarea
              id="description"
              name="description"
              placeholder="What did you design or build? What problem did it solve?"
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="field form-grid-full">
            <div className="field-label-row">
              <label htmlFor="technologies">Tools / technologies</label>
              <span className="field-hint">Separate items with commas</span>
            </div>
            <input
              id="technologies"
              name="technologies"
              type="text"
              placeholder="e.g. React, Figma, Webflow"
              value={form.technologies}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="dateCompleted">Completed on</label>
            </div>
            <input
              id="dateCompleted"
              name="dateCompleted"
              type="date"
              value={form.dateCompleted}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <div className="field-label-row">
              <label htmlFor="link">Link to case study (optional)</label>
            </div>
            <input
              id="link"
              name="link"
              type="url"
              placeholder="https://"
              value={form.link}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="actions-row">
          <div className="actions-secondary">
            You can always refine or add more projects later.
          </div>
          <button
            type="submit"
            className="primary-button"
            disabled={isSubmitDisabled}
          >
            <span className="primary-button-dot" aria-hidden="true" />
            <span>{isSubmitting ? 'Adding…' : 'Add project'}</span>
          </button>
        </div>
      </form>
    </section>
  )
}

export default ProjectForm

