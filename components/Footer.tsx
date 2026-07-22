export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-grid">

        {/* Column 1 */}
        <div className="footer-col">

          <h2 className="footer-logo">
            SMM Panel
          </h2>

          <p className="footer-description">
            SMM Panel is a leading and reliable social media marketing
            platform committed to providing fast and effective growth
            solutions across all popular social networks.
          </p>

          <h3 className="footer-subtitle">
            Follow Us
          </h3>

         <div className="social-icons">

  <div className="social-box">
    <img src="/images/f1.png" alt="Facebook" />
  </div>

  <div className="social-box">
    <img src="/images/f2.png" alt="Instagram" />
  </div>

  <div className="social-box">
    <img src="/images/f3.png" alt="X" />
  </div>

  <div className="social-box">
    <img src="/images/f4.png" alt="YouTube" />
  </div>

  <div className="social-box">
    <img src="/images/f5.png" alt="TikTok" />
  </div>

</div>

        </div>


        {/* Column 2 */}
        <div className="footer-col">

          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>FAQ</li>
          </ul>

        </div>


        {/* Column 3 */}
        <div className="footer-col">

          <h3>Company</h3>

          <ul>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>FAQs</li>
            <li>Contact Us</li>
          </ul>

        </div>


        {/* Column 4 */}
        <div className="footer-col">

          <h3>Contact Info</h3>

          <div className="contact-item">
  <div className="contact-icon">✉️</div>
  <span>support@smmpanel.com</span>
</div>

<div className="contact-item">
  <div className="contact-icon">📞</div>
  <span>+1 (234) 567-890</span>
</div>

<div className="contact-item">
  <div className="contact-icon">📍</div>
  <span>New York, USA</span>
</div>


        </div>

      </div>


<div className="footer-bottom">

  <p>© 2026 HQ Promo. We arer not affiliated with
    any social media platforms mentioned in this website. We 
    only provide social marketing services.
  </p>

 

</div>

    </footer>
  );
}
