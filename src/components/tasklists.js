import './tasklists.css'
import Header from './header';
import DownHeaders from './down-header';
import Footer from "./footer";
function Tasklists(){
    return(
        <>
        <Header />
        <DownHeaders />
        <div className="mid-section">
                <div class="left-card">
                    <div class='d-flex'>
                    <h2>Tasklists</h2>
                    <img src="./images/plus-round.png" alt="Logo" />
                    </div>
                    <hr></hr>
                    <div className='name'>padmbhushanc's tasklists</div>
                </div>
                <div className="main-content">
                    <div className="list-header d-flex">
                        <span>@padmbhushanc's tasklists</span>
                        <div className='talk-icons'>
                        <img src="./images/pencil.png" alt="Logo" />
                        <img src="./images/user.png" alt="Logo" />
                        <img src="./images/plus-black.png" alt="Logo" />
                        <img src="./images/delete.png" alt="Logo" />
                        </div>
                    </div>
                    <hr></hr>
                    <div className="bottom-info">
                        <h4> No tasks yet </h4>
                        <p> Create tasks and assign them to people to help keep your team on track. </p>
                        <button className="first-task">Create your first task</button>
                    </div>
                </div>
            </div>
              <Footer />
        </>
    )
}
export default Tasklists;