const Header = ({ searchTerm, setSearchTerm }) => (
  <header className="app-header">
    <h1>Creative Agency Portfolio</h1>
    <input 
      type="text" 
      placeholder="Search projects..." 
      className="search-input"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </header>
);

export default Header;