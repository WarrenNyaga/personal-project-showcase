function ProjectForm({ onAdd }) {
  const [formData, setFormData] = useState({ title: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    onAdd(formData);
    setFormData({ title: "", description: "" }); // Reset form
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>Add Project</h3>
      <input 
        placeholder="Title" 
        value={formData.title}
        onChange={(e) => setFormData({...formData, title: e.target.value})}
      />
      <textarea 
        placeholder="Description" 
        value={formData.description}
        onChange={(e) => setFormData({...formData, description: e.target.value})}
      />
      <button type="submit">Add</button>
    </form>
  );
}