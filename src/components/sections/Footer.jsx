import SectionWrapper from '../common/SectionWrapper';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <SectionWrapper>
        <div className="footer__content">
          <div className="footer__brand">
            <a href="#" className="footer__logo">Elementum</a>
            <p className="footer__tagline">
              To make your stay special and even more memorable
            </p>
          </div>

          <div className="footer__columns">
            <div className="footer__column">
              <h4 className="footer__column-title">Follow Us</h4>
              <ul className="footer__column-list">
                <li><a href="#">Instagram</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Youtube</a></li>
                <li><a href="#">Twitter</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Terms &amp; Policies</h4>
              <ul className="footer__column-list">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms &amp; Conditions</a></li>
                <li><a href="#">Explore</a></li>
                <li><a href="#">Accessibility</a></li>
              </ul>
            </div>

            <div className="footer__column">
              <h4 className="footer__column-title">Contact Info</h4>
              <ul className="footer__column-list">
                <li>1498w Fulton Ste, STE 2D</li>
                <li>Chicago, IL 63867</li>
                <li><a href="tel:+1234567890">(123) 456-7890</a></li>
                <li><a href="mailto:info@elementum.com">info@elementum.com</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Elementum. All rights reserved.</p>
        </div>
      </SectionWrapper>
    </footer>
  );
};

export default Footer;
