import Header from "./header"
import DownHeaders from "./down-header"
import Footer from "./footer"
import './freecredit.css'
function FreeCredit() {
    return (
        <>
            <Header />
            <DownHeaders />
            <div className="freeCredit">
                <div
                    className="bg-image" style={{ backgroundImage: "url('/images/bg.webp')" }} >
                    <div className="bginfo">
                        <img src="/images/comingsoon.webp" alt="Coming Soon" />
                        <p>We're sorry, the Friend Inviter is not yet available in your country. We're always looking to expand, so keep an eye out for this in the future!</p>
                        <a href="#">Back to home</a>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
export default FreeCredit