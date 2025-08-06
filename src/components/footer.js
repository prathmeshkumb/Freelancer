import "./footer.css"

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Left Section */}
          <div className="footer-left">
            <div className="footer-logo">
            <img src="./images/freelancer-logo-light.svg"></img>
            </div>

            <div className="footer-options">
              <div className="language-selector">
                <span className="globe-icon">🌐</span>
                <span>US (International) / English</span>
              </div>

              <div className="help-link">
                <span className="help-icon">❓</span>
                <span>Help & Support</span>
              </div>

              <div className="accessibility-link">
                <span className="accessibility-icon">♿</span>
                <span>Accessibility</span>
              </div>
            </div>
          </div>

          {/* Footer Links Columns */}
          <div className="footer-links">
            {/* Freelancer Column */}
            <div className="footer-column">
              <h3 className="column-title">Freelancer</h3>
              <ul className="link-list">
                <li>
                  <a href="#">Categories</a>
                </li>
                <li>
                  <a href="#">Projects</a>
                </li>
                <li>
                  <a href="#">Contests</a>
                </li>
                <li>
                  <a href="#">Freelancers</a>
                </li>
                <li>
                  <a href="#">Enterprise</a>
                </li>
                <li>
                  <a href="#">Innovation Challenges</a>
                </li>
                <li>
                  <a href="#">AI Development</a>
                </li>
                <li>
                  <a href="#">Membership</a>
                </li>
                <li>
                  <a href="#">Preferred Freelancer Program</a>
                </li>
                <li>
                  <a href="#">Project Management</a>
                </li>
                <li>
                  <a href="#">Local Jobs</a>
                </li>
                <li>
                  <a href="#">Photo Anywhere</a>
                </li>
                <li>
                  <a href="#">Showcase</a>
                </li>
                <li>
                  <a href="#">API for Developers</a>
                </li>
                <li>
                  <a href="#">Get Verified</a>
                </li>
                <li>
                  <a href="#">Desktop App</a>
                </li>
              </ul>
            </div>

            {/* About Column */}
            <div className="footer-column">
              <h3 className="column-title">About</h3>
              <ul className="link-list">
                <li>
                  <a href="#">About us</a>
                </li>
                <li>
                  <a href="#">How it Works</a>
                </li>
                <li>
                  <a href="#">Security</a>
                </li>
                <li>
                  <a href="#">Investor</a>
                </li>
                <li>
                  <a href="#">Sitemap</a>
                </li>
                <li>
                  <a href="#">Stories</a>
                </li>
                <li>
                  <a href="#">News</a>
                </li>
                <li>
                  <a href="#">Team</a>
                </li>
                <li>
                  <a href="#">Awards</a>
                </li>
                <li>
                  <a href="#">Press Releases</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
              </ul>
            </div>

            {/* Terms Column */}
            <div className="footer-column">
              <h3 className="column-title">Terms</h3>
              <ul className="link-list">
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms and Conditions</a>
                </li>
                <li>
                  <a href="#">Copyright Policy</a>
                </li>
                <li>
                  <a href="#">Code of Conduct</a>
                </li>
                <li>
                  <a href="#">Fees and Charges</a>
                </li>
              </ul>
            </div>

            {/* Partners Column */}
            <div className="footer-column">
              <h3 className="column-title">Partners</h3>
              <ul className="link-list">
                <li>
                  <a href="#">Escrow.com</a>
                </li>
                <li>
                  <a href="#">Loadshift</a>
                </li>
                <li>
                  <a href="#">Warrior Forum</a>
                </li>
              </ul>
            </div>

            {/* Apps Column */}
            <div className="footer-column">
              <h3 className="column-title">Apps</h3>
              <div className="app-buttons">
                <a href="#" className="app-button">
                  <img src="/images/app-store.svg" alt="Download on App Store" />
                </a>
                <a href="#" className="app-button">
                <img src="/images/google-play.svg" alt="Download on App Store" />
                </a>
              </div>
                {/* Social Media Icons */}
          <div className="footer-social">
            <a href="#" className="social-icon">
            <img className='social-img' src="/images/face.png" alt="" />
            </a>
            <a href="#" className="social-link">
            <img className='social-img' src="/images/twitter.png" alt="" />
            </a>
            <a href="#" className="social-link">
            <img className='social-img' src="/images/youtube.png" alt="" />
            </a>
            <a href="#" className="social-link">
            <img className='social-img' src="/images/insta.png" alt="" />
            </a>
          </div>
            </div>
          </div>

        
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-stats">
            <div className="stat">
              <div className="stat-number">82,736,698</div>
              <div className="stat-label">Registered Users</div>
            </div>
            <div className="stat">
              <div className="stat-number">24,896,893</div>
              <div className="stat-label">Total Jobs Posted</div>
            </div>
          </div>

          <div className="footer-copyright">
            <p>Freelancer ® is a registered Trademark of Freelancer Technology Pty Limited (ACN 142 189 759)</p>
            <p>Copyright © 2025 Freelancer Technology Pty Limited (ACN 142 189 759)</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
