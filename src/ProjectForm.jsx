const ProjectForm = ({ formData, setFormData, handleImageChange, handleAddProject }) => (
  <section className="form-container">
    <h2>Add New Project</h2>
    <form onSubmit={handleAddProject} className="project-form">
      <input 
        placeholder="Project Title" 
        value={formData.title}
        onChange={(e) => setFormData({...formData, title: e.target.value})}
      />
      <input 
        placeholder="Category" 
        value={formData.category}
        onChange={(e) => setFormData({...formData, category: e.target.value})}
      />
      <input 
        type="file" 
        accept="image/*"
        className="file-input"
        onChange={handleImageChange}
      />
      <textarea 
        placeholder="Description" 
        value={formData.description}
        onChange={(e) => setFormData({...formData, description: e.target.value})}
      />
      <button type="submit">Publish Project</button>
    </form>
  </section>
);

export default ProjectForm;