import { useState } from 'react';
import './App.css';
import Header from './Header';
import ProjectForm from './ProjectForm';
import ProjectList from './ProjectList';

function App() {
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      title: "Modern Dashboard", 
      category: "Web App", 
      description: "A high-performance admin panel.", 
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2, 
      title: "Brand Identity", 
      category: "Design", 
      description: "Visual language for a tech startup.", 
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80" 
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({ title: "", category: "", description: "", image: "" });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData({ ...formData, image: imageUrl });
    }
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category) return;
    
    const newProject = {
      ...formData,
      id: Date.now(),
      image: formData.image || "https://via.placeholder.com/400x250?text=Project+Image"
    };
    
    setProjects([newProject, ...projects]);
    setFormData({ title: "", category: "", description: "", image: "" });
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="main-layout">
        <ProjectForm 
          formData={formData} 
          setFormData={setFormData} 
          handleImageChange={handleImageChange} 
          handleAddProject={handleAddProject} 
        />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;
