import './services.css'
import Header from './header';
import DownHeaders from './down-header';
import Footer from './footer';
function Services() {
    return (
        <>
        <Header />
        <DownHeaders />
            <div class="container py-4">
                <div class="d-flex justify-content-between align-items-center flex-wrap mb-4">
                    <h4 class="fw-bold">Projects, Contests and Quotes</h4>
                    <div class="btn-group view-toggle" role="group">
                        <button type="button" class="btn btn-outline-secondary">Client</button>
                        <button type="button" class="btn btn-primary">Freelancer</button>
                    </div>
                </div>

                <ul class="nav nav-tabs mb-3 flex-wrap">
                    <li class="nav-item"><a class="nav-link" href="#">Bids</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Current Work</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Past Work</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Contest Entries</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Pending Prizes</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Prizes Released</a></li>
                    <li class="nav-item"><a class="nav-link" href="#">Quotes</a></li>
                    <li class="nav-item"><a class="nav-link active" href="#">Services</a></li>
                </ul>

                <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-3">
                    <div class="input-group search-box">
                        <input type="text" class="form-control border-start-0" placeholder="Search Services" />
                    </div>
                    <div class="d-flex gap-2 align-items-center">
                        <label for="show">Show:</label>
                        <select class="form-select form-select-sm w-auto" id="show">
                            <option>10</option>
                            <option>20</option>
                        </select>

                        <label for="view">View:</label>
                        <select class="form-select form-select-sm w-auto" id="view">
                            <option>All</option>
                            <option>Active</option>
                        </select>
                    </div>
                </div>

                <div class="card text-center no-service">
                    <div class="card-body">
                        {/* <img src="https://cdn-icons-png.flaticon.com/512/10097/10097247.png" class="img-fluid mb-3" width="50" alt="No Services"></img> */}
                        <h6 class="fw-bold">You have no services yet</h6>
                        <p>You will be able to view and manage your services here.</p>
                        <button class="btn btn-danger fw-bold px-4">Create a Service</button>
                    </div>
                </div>
            </div>
        <Footer />
        </>
    )
}
export default Services;




