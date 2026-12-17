import './dropdown.css'

function Dropdown({ title, children }) {
  return (
    <div className="dropdown">
      <div className="dropdown-header">
        <h2>{title}</h2>
      </div>

      <div className="dropdown-content">
        <p>{children}</p>
      </div>
    </div>
  );
}

export default Dropdown;