import LogoRaysAnimation from "../common/LogoRaysAnimation";
import Button from "../button/Button";
import "./Footer.css";
import twitter from "../../assets/icons/twitter.svg";
import fb from "../../assets/icons/fb.svg";
import insta from "../../assets/icons/insta.svg";
import git from "../../assets/icons/git.svg";

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-cta-wrapper">
                <LogoRaysAnimation width="340px" height="340px">
                    <div className="footer-cta">
                        <div className="cta-content">
                            <h2 className="cta-title">Design transformation, built for scale</h2>
                            <Button label="More About Himavan" width="194px" background="#ffffff" color="#121212" />
                        </div>
                    </div>
                </LogoRaysAnimation>
            </div>

            <div className="footer-container">
                <div className="footer-bottom">
                    <div className="footer-info">
                        <a href="mailto:info@himavanstudio.in" className="footer-email">info@himavanstudio.in ↗</a>
                        <p className="footer-credit">We place great emphasis on providing designers, artists, and brands with typography that elevates their visual communication.</p>
                    </div>
                    <div className="footer-links-social">
                        <div className="social-icons">
                            {/* Placeholder for social icons */}
                            {/* <span className="social-icon">𝕏</span>
                            <span className="social-icon">f</span>
                            <span className="social-icon">📸</span>
                            <span className="social-icon">🐙</span> */}
                            <img src={twitter} alt="twitter" />
                            <img src={fb} alt="fb" />
                            <img src={insta} alt="insta" />
                            <img src={git} alt="git" />
                        </div>
                        {/* <div className="bottom-links">
                        <a href="#">License</a>
                        <a href="#">Style Guide</a>
                        <a href="#">Changelog</a>
                    </div> */}
                    </div>
                </div>
                <div className="footer-copyright">
                    <p>Designed & Developed by <span>Himavan Design Studio</span></p>
                    <div className="bottom-links">
                        <a href="#">License</a>
                        |
                        <a href="#">Style Guide</a>
                        |
                        <a href="#">Changelog</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
