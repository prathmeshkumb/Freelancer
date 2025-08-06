import './myproject.css'
import Header from './header'
import DownHeaders from './down-header'
import Footer from './footer'
function Myproject() {
    return (
        <>
            <Header />
            <DownHeaders />
            <div className='container-fluid'>
                <div class="header-section">
                    <h3>Projects, Contests and Quotes</h3>
                    <div class="view-section d-flex align-items-center">
                        <span class="me-2 text-muted">View as</span>
                        <div class="btn-group view-as-toggle" role="group" aria-label="View as toggle">
                            <button type="button" class="btn btn-light">Client</button>
                            <button type="button" class="btn btn-primary active">Freelancer</button>
                        </div>
                    </div>
                </div>
                <ul class="nav nav-tabs">
                    <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="#">Bids</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Current Work</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Past Work</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Contest Entries</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Pending Prizes</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Prizes Released</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Quotes</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Services</a>
                    </li>
                </ul>

                <div class="search-filter-section">
                    <div class="input-group search-input-group">
                        <input type="text" class="form-control" placeholder="Search Projects" aria-label="Search Projects"></input>
                    </div>
                    <div class="filter-dropdowns">
                        <div class="d-flex ">
                            <span class="me-2 my-2 text-muted">Show:</span>
                            <select class="form-select" aria-label="Show entries">
                                <option selected>10</option>
                                <option value="25">25</option>
                                <option value="50">50</option>
                            </select>
                        </div>
                        <div class="d-flex align-items-center">
                            <span class="me-2 text-muted">View:</span>
                            <select class="form-select" aria-label="View type">
                                <option selected>All</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="table ">
                        <thead>
                            <tr>
                                <th scope="col">Project Name</th>
                                <th scope="col">Total Bids</th>
                                <th scope="col">Average Bid</th>
                                <th scope="col">My Bid</th>
                                <th scope="col">Bid Placed</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td data-label="Project Name">WordPress Portfolio Site</td>
                                <td data-label="Total Bids">103</td>


                                <td>₹7,313.00 INR</td>
                                <td>₹3,500.00 INR</td>
                                <td>8 days ago</td>
                                <td>
                                    <div class="btn-group">
                                        <button type="button" class="btn btn-light">Edit</button>
                                        <button type="button" class="btn btn-light dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                                            <span class="visually-hidden">Toggle Dropdown</span>
                                        </button>
                                        <ul class="dropdown-menu">
                                            <li><a class="dropdown-item" href="#">View</a></li>
                                            <li><a class="dropdown-item" href="#">Delete</a></li>
                                        </ul>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>Shopify E-commerce Site Development</td>
                                <td>137</td>
                                <td>$167.00 AUD</td>
                                <td>$100.00 AUD</td>
                                <td>8 days ago</td>
                                <td>
                                    <div class="btn-group">
                                        <button type="button" class="btn btn-light">Edit</button>
                                        <button type="button" class="btn btn-light dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                                            <span class="visually-hidden">Toggle Dropdown</span>
                                        </button>
                                        <ul class="dropdown-menu">
                                            <li><a class="dropdown-item" href="#">View</a></li>
                                            <li><a class="dropdown-item" href="#">Delete</a></li>
                                        </ul>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>Framer Site Cleanup and Integration</td>
                                <td>77</td>
                                <td>$159.00 AUD</td>
                                <td>$50.00 AUD</td>
                                <td>8 days ago</td>
                                <td>
                                    <div class="btn-group">
                                        <button type="button" class="btn btn-light">Edit</button>
                                        <button type="button" class="btn btn-light dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                                            <span class="visually-hidden">Toggle Dropdown</span>
                                        </button>
                                        <ul class="dropdown-menu">
                                            <li><a class="dropdown-item" href="#">View</a></li>
                                            <li><a class="dropdown-item" href="#">Delete</a></li>
                                        </ul>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </>
    )
}
export default Myproject







