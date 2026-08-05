'use client';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Ahmed Atef. All rights reserved.</p>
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
    </footer>
  );
}
