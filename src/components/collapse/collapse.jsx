import { useState } from 'react';
import './collapse.css'

function Collapse({ title, children }) {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapse">
        <div className="collapse-header">
            <h2>{title}</h2>
            <i className={`fa-solid fa-chevron-up ${isOpen ? 'chevron-open' : ''}`} onClick={() => setIsOpen(!isOpen)}></i>
        </div>

        <div className={`collapse-content ${isOpen ? 'collapse-content-open' : ''}`}>
            {children}
        </div>
        
    </div>
    );
}

export default Collapse;