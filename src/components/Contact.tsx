'use client';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Get In Touch</h2>
          <div className="section-line"></div>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div className="contact-details">
                <h3>Phone</h3>
                <p><a href="https://wa.me/201149430563" target="_blank" rel="noopener noreferrer" className="contact-link">01149430563</a></p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="contact-details">
                <h3>Email</h3>
                <p><a href="mailto:ahmed8482atef@gmail.com" className="contact-link">ahmed8482atef@gmail.com</a></p>
              </div>
            </div>
            <div className="contact-item social-media-section">
              <div className="contact-icon">
                <i className="fas fa-share-alt"></i>
              </div>
              <div className="contact-details">
                <h3>Follow Me</h3>
                <div className="social-media-links">
                  <a href="https://www.facebook.com/ahmed.atef.513215?mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className="social-media-link facebook" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://www.tiktok.com/@ahmed.atef845?_t=ZS-8yy1gcAaXFi&_r=1" target="_blank" rel="noopener noreferrer" className="social-media-link tiktok" aria-label="TikTok">
                    <i className="fab fa-tiktok"></i>
                  </a>
                  <a href="https://www.linkedin.com/in/ahmedatefdev?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="social-media-link linkedin" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="https://www.instagram.com/its___a7med1?igsh=NHF3bGh1dWNsMmw2" target="_blank" rel="noopener noreferrer" className="social-media-link instagram" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <form id="contact-form" className="form" suppressHydrationWarning>
              <div className="form-group">
                <input type="text" id="user_name" name="user_name" className="form-input" placeholder="Your Name" required suppressHydrationWarning />
                <span className="form-error" id="name-error"></span>
              </div>
              <div className="form-group">
                <input type="email" id="user_email" name="user_email" className="form-input" placeholder="Your Email" required suppressHydrationWarning />
                <span className="form-error" id="email-error"></span>
              </div>
              <div className="form-group">
                <textarea id="message" name="message" className="form-input" rows={5} placeholder="Your Message" required suppressHydrationWarning></textarea>
                <span className="form-error" id="message-error"></span>
              </div>
              <button type="submit" className="btn btn-primary" id="submit-btn" suppressHydrationWarning>
                <span className="btn-text">Send Message</span>
                <span className="btn-loading" style={{display: 'none'}}>
                  <i className="fas fa-spinner fa-spin"></i> Sending...
                </span>
              </button>
            </form>
            <div id="form-status" className="form-status" style={{display: 'none'}}>
              <div id="success-message" className="success-message" style={{display: 'none'}}>
                <i className="fas fa-check-circle"></i>
                <p>Thank you! Your message has been sent successfully.</p>
              </div>
              <div id="error-message" className="error-message" style={{display: 'none'}}>
                <i className="fas fa-exclamation-circle"></i>
                <p>Sorry, there was an error sending your message. Please try again.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
