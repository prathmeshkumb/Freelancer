import "./Home.css"
import Header from "./header"
import DownHeaders from "./down-header"
import Footer from "./footer"

function Home() {
    return (
        <>
            <Header />
            <DownHeaders />
         

            <div className="main-section d-flex">
                <div className="cards">
                    <div className="card-section">
                        <div className="annoucment d-flex">
                            <img src="./images/short-logo.webp" alt="Logo" />
                            <div className="annoucment-info">
                                <div> General Announcements </div>
                                <img className="ann-img" src="./images/admin.png" alt="Admin" />
                                <span className="fw-bold"> Freelancer.com Official </span>
                                <span> @freelancer </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/verified.svg" alt="Verified" />{" "}
                                </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/freelancer-staff.svg" alt="Staff" />{" "}
                                </span>
                                <span> · Updated 5 day ago</span>
                                <span> · Edited</span>
                                <img className="three-dot" src="./images/three dot.png" alt="Menu" />
                            </div>
                        </div>
                        <div className="para-info">
                            <p>
                                FRLCY is Now Trading in the United States! 🚀📈 <br />
                                <br />
                                To our incredible community of freelancers, supporters, and partners around the world — we're excited to
                                announce that our company stock (OTCQX: FRLCY) is now officially trading in the United States.
                                <br />
                                <br />
                                Learn more at <a href="#"> freelancer.com/investor</a>...
                            </p>
                        </div>
                        <div className="card-img">
                            <img src="./images/card-img1.png" alt="Trading announcement" />
                        </div>
                        <div className="like">
                            <img className="like-img" src="./images/like.png" alt="Like" />
                            <span>420</span>
                            <img className="dislike-img" src="./images/dislike.png" alt="Dislike" />
                        </div>
                    </div>

                    <div className="card-section my-3 h-auto">
                        <div className="annoucment d-flex">
                            <img src="./images/sec-card.webp" alt="Profile" />
                            <div className="annoucment-info">
                                <div> General Announcements </div>
                                <img className="ann-img" src="./images/admin.png" alt="Admin" />
                                <span className="fw-bold"> Product Knowledge T. </span>
                                <span> @ProductKnowledge </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/verified.svg" alt="Verified" />{" "}
                                </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/freelancer-staff.svg" alt="Staff" />{" "}
                                </span>
                                <span> · 1 Month ago</span>
                                <img className="three-dot" src="./images/three dot.png" alt="Menu" />
                            </div>
                        </div>
                        <div className="para-info">
                            <p>
                                Airwallex Holidays <br />
                                <br />
                                There was a recent delay in BDT withdrawals due to Airwallex holidays. Please note that multiple
                                Airwallex holidays may impact withdrawal requests. For a complete list of Airwallex holidays, you can
                                refer to this link:
                                <br /> <a href=""> https://help.airwallex.com/hc/en-gb/articles/9423459821967-Public-Holiday-Notice</a>
                            </p>
                        </div>
                        <div className="card-box d-flex ms-3">
                            <div className="box-info">
                                <h6> Airwallex Help Centre </h6>
                                <h5> Public Holiday Notice </h5>
                                <p>
                                    {" "}
                                    Please note that bank processing time may be delayed on public holidays, including trades involving
                                    currencies from these countries as our banking partners are closed during that time. We will upda...{" "}
                                </p>
                            </div>
                            <div className="box-img">
                                <img className="like-img" src="./images/box-img.svg" alt="Box image" />
                            </div>
                        </div>
                        <div className="like">
                            <img className="like-img" src="./images/like.png" alt="Like" />
                            <span>1K</span>
                            <img className="dislike-img" src="./images/dislike.png" alt="Dislike" />
                        </div>
                    </div>

                    <div className="card-section my-3 h-auto">
                        <div className="annoucment d-flex">
                            <img src="./images/sec-card.webp" alt="Profile" />
                            <div className="annoucment-info">
                                <div> General Announcements </div>
                                <img className="ann-img" src="./images/admin.png" alt="Admin" />
                                <span className="fw-bold"> Product Knowledge T. </span>
                                <span> @ProductKnowledge </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/verified.svg" alt="Verified" />{" "}
                                </span>
                                <span>
                                    {" "}
                                    <img className="ann-img" src="./images/freelancer-staff.svg" alt="Staff" />{" "}
                                </span>
                                <span> ·Updated 1 Month ago</span>
                                <img className="three-dot" src="./images/three dot.png" alt="Menu" />
                            </div>
                        </div>
                        <div className="para-info">
                            <p>
                                Philippines Value Added Tax (VAT) on all Digital Services <br />
                                <br />
                                The Philippine government has recently imposed a 12% VAT on all digital services consumed <br /> in the
                                Philippines ( <a href=""> https://www.bir.gov.ph/vat-on-ds </a> ). In line with this,{" "}
                                <a href=""> Freelancer.com </a> will implement a 12% VAT <br /> for purchases by non-VAT-registered
                                users in the Philippines. VAT-registered Philippines users will not be <br /> charged the 12% VAT on the
                                platform, as they are required to remit VAT directly to the Bureau of Internal <br /> Revenue (BIR)
                                themselves.
                            </p>
                        </div>
                        <div className="card-box d-flex ms-3">
                            <div className="box-info">
                                <h5> Bureau of Internal Revenue </h5>
                                <p>
                                    {" "}
                                    The Bureau of Internal Revenue (BIR) Website (www.bir.gov.ph) is a transaction hub where the taxpaying
                                    public can conveniently access anytime, anywhere updated information on the Philippine tax laws and
                                    their implementing regulations and…{" "}
                                </p>
                            </div>
                            <div className="box-img">
                                <img className="like-img" src="./images/box-img2.png" alt="BIR logo" />
                            </div>
                        </div>
                        <div className="like">
                            <img className="like-img" src="./images/like.png" alt="Like" />
                            <span>934</span>
                            <img className="dislike-img" src="./images/dislike.png" alt="Dislike" />
                        </div>
                    </div>
                </div>

                <div className="right-section">
                    <div className="setup">
                        <span className="span1"> Set up your account </span>
                        <span className="span2"> 55% done </span>
                    </div>
                    <input className="input1" type="range" />
                    <p>Having a complete verified account will increase the chances of getting jobs.</p>
                    <h6>Complete your account setup by:</h6>
                    <div className="exam-card">
                        <span className="exam-icon">
                            {" "}
                            <img src="./images/box-verify.png" alt="Verify" />
                        </span>
                        <div className="exam-details">
                            <span className="exam-title">
                                Pass the US English Exam - <br /> Level 1
                            </span>
                            <span className="exam-percentage">+ 18%</span>
                        </div>
                    </div>
                    <hr />
                    <div className="balance">
                        <span className="span3"> Balance </span>
                        <span className="span4">
                            {" "}
                            <img className="plus" src="./images/plus.png" alt="Plus" /> Add Funds{" "}
                        </span>
                    </div>
                    <div className="india">
                        <span className="span5">
                            {" "}
                            <img className="plus" src="./images/in.webp" alt="India flag" /> Indian Rupee{" "}
                        </span>
                        <span className="span6"> ₹0.00 INR </span>
                    </div>
                    <hr />
                    <div className="balance">
                        <span className="span3"> Free Member </span>
                        <span className="span5">
                            <svg
                                width="100%"
                                height="100%"
                                viewBox="0 0 24 24"
                                version="1.1"
                                xmlns="http://www.w3.org/2000/svg"
                                fit=""
                                preserveAspectRatio="xMidYMid meet"
                                focusable="false"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M23 8C23 9.1 22.1 10 21 10C20.82 10 20.65 9.98 20.49 9.93L16.93 13.48C16.98 13.64 17 13.82 17 14C17 15.1 16.1 16 15 16C13.9 16 13 15.1 13 14C13 13.82 13.02 13.64 13.07 13.48L10.52 10.93C10.36 10.98 10.18 11 10 11C9.82 11 9.64 10.98 9.48 10.93L4.93 15.49C4.98 15.65 5 15.82 5 16C5 17.1 4.1 18 3 18C1.9 18 1 17.1 1 16C1 14.9 1.9 14 3 14C3.18 14 3.35 14.02 3.51 14.07L8.07 9.52C8.02 9.36 8 9.18 8 9C8 7.9 8.9 7 10 7C11.1 7 12 7.9 12 9C12 9.18 11.98 9.36 11.93 9.52L14.48 12.07C14.64 12.02 14.82 12 15 12C15.18 12 15.36 12.02 15.52 12.07L19.07 8.51C19.02 8.35 19 8.18 19 8C19 6.9 19.9 6 21 6C22.1 6 23 6.9 23 8Z"
                                ></path>
                            </svg>{" "}
                            Insights
                        </span>
                    </div>
                    <div className="bids">
                        <span className="span6"> 3 Bids </span>
                        <span className="span7">
                            {" "}
                            left out of 6 <img className="watch" src="./images/watch.png" alt="Watch" />{" "}
                        </span>
                    </div>
                    <hr />
                    <div className="temp">
                        <img src="./images/project-temp.webp" alt="Project template" />
                    </div>
                    <hr />
                    <div className="poll">
                        <h2>Polls</h2>
                        <p> Do you use AI tools (e.g ChatGPT, Midjourney, Github Copilot) as part of your work? </p>
                    </div>
                    <div className="que">
                        <div className="survey-container">
                            <form className="survey-form">
                                <div className="radio-option">
                                    <input type="radio" id="not-tried" name="ai-usage" value="not-tried" className="radio-input" />
                                    <label htmlFor="not-tried" className="radio-label">
                                        No, I have not tried them
                                    </label>
                                </div>
                                <div className="radio-option">
                                    <input type="radio" id="not-useful" name="ai-usage" value="not-useful" className="radio-input" />
                                    <label htmlFor="not-useful" className="radio-label">
                                        No, they aren't useful to me
                                    </label>
                                </div>
                                <div className="radio-option">
                                    <input type="radio" id="occasionally" name="ai-usage" value="occasionally" className="radio-input" />
                                    <label htmlFor="occasionally" className="radio-label">
                                        Only occasionally
                                    </label>
                                </div>
                                <div className="radio-option">
                                    <input type="radio" id="assistant" name="ai-usage" value="assistant" className="radio-input" />
                                    <label htmlFor="assistant" className="radio-label">
                                        Yes, as an assistant
                                    </label>
                                </div>
                                <div className="radio-option">
                                    <input type="radio" id="most-work" name="ai-usage" value="most-work" className="radio-input" />
                                    <label htmlFor="most-work" className="radio-label">
                                        Yes, it does most of my work
                                    </label>
                                </div>
                            </form>
                        </div>
                        <div className="ans">
                            <button>Submit Answer</button>
                            <a href="#">Skip Question</a>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Home
