import './header.css'
function Header() {
    return (
        <div>
            <nav className='w-100 bg-dark  d-flex'>
                <div className="logo">
                    <img src="./images/freelancer-logo-light.svg"></img>
                </div>
                <div className="Dropdown-section d-flex">
                    <div id='dropdown1' className="dropdown">
                        <button className="btn btn-secondary dropdown-toggle no-caret" type="button" id="dropdownMenu2" data-bs-toggle="dropdown" aria-expanded="false">
                            Browse
                        </button>
                        <div id='inner-div' className="dropdown-menu" aria-labelledby="dropdownMenu2">
                            <div className="position-relative search-bar mx-auto">
                                <i className="bi bi-search"></i>
                                <input type="search" class="form-control" placeholder="Search Freelancer.com" aria-label="Search Freelancer.com" />
                            </div>
                            <div class="container-fluid px-0">
                                <div className="row mb-4">
                                    <h5 className="section-heading">Search</h5>

                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-check2-square feature-icon icon-projects" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Projects</strong><br />
                                                Explore exciting new project opportunities now!
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-trophy feature-icon icon-contests" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Contests</strong><br />
                                                Unleash your talent and win Freelancer contests!
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-person-circle feature-icon icon-freelancers" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Freelancers</strong><br />
                                                Find top-rated freelancers for your project
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-ticket-perforated-fill feature-icon icon-freemarket" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Freemarket</strong><br />
                                                Handpicked services from our best freelancers
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row mb-4">
                                    <h5 className="section-heading">Freelancing Tools</h5>

                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-shield-check feature-icon icon-verified" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Verified by Freelancer</strong><br />
                                                Increase your chances of winning projects
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-star-fill feature-icon icon-preferred" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Preferred Freelancer</strong><br />
                                                Access exclusive projects and stand out
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-airplane-engines feature-icon icon-memberships" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Memberships</strong><br />
                                                Get earning opportunities and savings
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-3 col-sm-6">
                                        <div className="feature-item">
                                            <i className="bi bi-mortarboard feature-icon icon-exams" aria-hidden="true"></i>
                                            <div className="feature-text">
                                                <strong>Exams</strong><br />
                                                Prove your skills to win more work
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="row mb-4">
                                    <h5 class="section-heading">Client Tools</h5>

                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-r-circle feature-icon icon-recruiter" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Recruiter</strong><br />
                                                Get assistance finding the perfect freelancer
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-flag-fill feature-icon icon-technical" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Technical Co-pilot</strong><br />
                                                Our staff will ensure your project is a success
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-globe feature-icon icon-enterprise" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Enterprise</strong><br />
                                                Turn your organization’s ideas into reality
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-geo-alt feature-icon icon-localjobs" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Local Jobs</strong><br />
                                                Get help in any location, anywhere in the world
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="row mb-4">
                                    <h5 class="section-heading">Explore Freelancer</h5>

                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-gem feature-icon icon-showcase" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Showcase</strong><br />
                                                Get inspiration from the world's best
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-calendar2-check feature-icon icon-community" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Community</strong><br />
                                                Browse resources for your business and career
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-people feature-icon icon-discover" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Discover</strong><br />
                                                Discover featured work from our best freelancers
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-3 col-sm-6">
                                        <div class="feature-item">
                                            <i class="bi bi-question-circle feature-icon icon-support" aria-hidden="true"></i>
                                            <div class="feature-text">
                                                <strong>Customer Support</strong><br />
                                                Browse the Help Center or get in touch with us
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div id='dropdown2' className="dropdown">
                        <button className="btn btn-secondary dropdown-toggle no-caret" type="button" id="dropdownMenu2" data-bs-toggle="dropdown" aria-expanded="false">
                            Manage
                        </button>
                        <div id='inner-div2' class="dropdown-menu" aria-labelledby="dropdownMenu2">

                            <div class="dashboard-container">
                                <div class="section">
                                    <div class="section-header">
                                        <h3 class="section-title">Recent Projects</h3>
                                        <a href="#" class="view-all-link">View All</a>
                                    </div>
                                    <div class="empty-state">
                                        You do not have any active projects.
                                    </div>
                                    <div class="text-center">
                                        <a href="#" class="create-link">Create one</a> to get started!
                                    </div>
                                </div>

                                <div class="section-divider"></div>
                                <div class="section">
                                    <div class="section-header">
                                        <h3 class="section-title">Lists</h3>
                                        <a href="#" class="view-all-link">View All</a>
                                    </div>
                                    <div class="lists-container">
                                        <a href="#" class="list-item">
                                            <i class="fas fa-heart list-icon favorites-icon"></i>
                                            <span>Favorites</span>
                                        </a>
                                        <a href="#" class="list-item">
                                            <i class="fas fa-briefcase list-icon hires-icon"></i>
                                            <span>My Hires</span>
                                        </a>
                                        <a href="#" class="list-item">
                                            <i class="fas fa-eye list-icon viewed-icon"></i>
                                            <span>Recently Viewed</span>
                                        </a>
                                    </div>
                                </div>

                                <div class="section-divider"></div>
                                <div class="section">
                                    <div class="section-header">
                                        <h3 class="section-title">Tasklists</h3>
                                        <a href="#" class="view-all-link">View All</a>
                                    </div>
                                </div>

                                <div class="section-divider"></div>
                                <div class="section">
                                    <div class="section-header">
                                        <h3 class="section-title">Project Updates</h3>
                                        <a href="#" class="view-all-link">View All</a>
                                    </div>
                                    <div class="empty-state">
                                        You do not have any active projects.
                                    </div>
                                    <div class="text-center">
                                        <a href="#" class="create-link">Browse projects</a> to start work and give updates.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div id='dropdown3' className="dropdown">
                        <button className="btn btn-secondary dropdown-toggle no-caret" type="button" id="dropdownMenu2" data-bs-toggle="dropdown" aria-expanded="false">
                            Groups
                        </button>
                        <div id='inner-div3' className="dropdown-menu" aria-labelledby="dropdownMenu2">
                            <div class="container my-4">
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <h5 class="mb-0 fw-bold">Groups</h5>
                                    <a href="#" class="text-primary text-decoration-none">View All</a>
                                </div>

                                <div class="list-group">
                                    <div class="list-group-item border-0 px-0">
                                        <div class="fw-semibold">General Announcements</div>
                                        <small class="text-muted">Updated 9 days ago</small>
                                    </div>
                                    <div class="list-group-item border-0 px-0">
                                        <div class="fw-semibold">Welcome to Freelancer</div>
                                        <small class="text-muted">Updated 5 months ago</small>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
                </div>
                <div className="icons">
                    <img className="noti-icon" src="./images/noti.png"></img>
                    <img className="message-icon" src="./images/projectmsg.png"></img>
                    <img className="project-icon" src="./images/message.png"></img>
                </div>
                <div className="btn-project">
                    <button>
                        Post a Project
                    </button>
                </div>
                <div className="account d-flex">
                    <div className="profile-img">
                        <img src="./images/prathmesh.jpg"></img>
                    </div>
                    <div className="acc-info">
                        <h5>@prathmesh</h5>
                        <p className="para fw-3">₹0.00INR</p>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Header;









