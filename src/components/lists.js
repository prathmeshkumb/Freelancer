import Header from "./header";
import './lists.css';
import DownHeaders from "./down-header";
import Footer from "./footer";
// import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
function Lists() {
    return (
        <>
            <Header />
            <DownHeaders />
            <div className="mid-section">
                <div class="sidebar">
                    <div class='d-flex'>
                    <h2>Lists</h2>
                    <button className="new-list">+ New List</button>
                    </div>
                    <hr></hr>
                    <h3>Users</h3>
                    <ul>
                        <li className="active"><span class="icon-heart"></span> Favorites</li>
                        <li><span className="icon-briefcase"></span> My Hires</li>
                        <li><span className="icon-eye"></span> Recently Viewed</li>
                    </ul>
                    <hr></hr>
                    <h3>Group posts</h3>
                    <ul>
                        <li><span className="icon-bookmark"></span> Bookmarks</li>
                    </ul>
                </div>
                <div className="main-content">
                    <div className="list-header">
                        <span className="private">Private</span> · <span class="members">0 members</span>
                    </div>
                    <hr></hr>
                    <div className="empty-list">
                        <h4>This list is empty</h4>
                        <p>Add freelancers to your list for the most convenient way to access them later.</p>
                        <button className="browse-freelancers">Browse Freelancers</button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
export default Lists;


