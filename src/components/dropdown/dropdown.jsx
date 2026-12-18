import { useState } from 'react';
import './dropdown.css'

function Dropdown({ title, children }) {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dropdown">
        <div className="dropdown-header">
            <h2>{title}</h2>
            <i className={`fa-solid fa-chevron-up ${isOpen ? 'chevron-open' : ''}`} onClick={() => setIsOpen(!isOpen)}></i>
        </div>

        <div className={`dropdown-content ${isOpen ? 'dropdown-content-open' : ''}`}>
            {children}
        </div>
        
    </div>
    );
}

export default Dropdown;