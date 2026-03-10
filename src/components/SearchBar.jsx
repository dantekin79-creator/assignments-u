import React from 'react'

function SearchBar({ value, onChange }) {
  const handleChange = (event) => {
    onChange(event.target.value)
  }

  return (
    <div className="search-shell">
      <div className="section-label">Browse projects</div>

      <div className="search-row">
        <div className="search-input-shell">
          <span className="search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by project, client, or keyword…"
            value={value}
            onChange={handleChange}
          />
        </div>

        <div className="search-hint">
          Type to instantly filter the list of projects. This does not reload the page.
        </div>
      </div>
    </div>
  )
}

export default SearchBar

