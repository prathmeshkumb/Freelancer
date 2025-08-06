// src/components/down-header.js
import { Link } from 'react-router-dom';
import './down-header.css';

function DownHeaders() {
    return (
        <div className="down-nav">
            <div className="links">
                <Link to="/">Dashboard</Link>
                <Link to="/lists">Lists</Link>
                <Link to="/tasklists">Tasklists</Link>
                <Link to="/myproject">My Projects</Link>
                <Link to="/services">Services</Link>
                <Link to="/inbox">Inbox</Link> 
                <Link to="/feedback">Feedback</Link>
                <Link to="/freecredit">Free Credit</Link>
                <Link to="/updates">Project Updates</Link> 
                <Link to="/bookmarks">Bookmarks</Link> 

            </div>
        </div>
    );
}

export default DownHeaders;
