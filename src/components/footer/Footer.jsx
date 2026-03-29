// import LogoRaysAnimation from "../common/LogoRaysAnimation";
import Button from "../button/Button";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-cta">
                {/* <LogoRaysAnimation> */}
                <div className="cta-content">
                    <h2 className="cta-title">Design transformation, built for scale</h2>
                    <Button label="More About Himavan" width="220px" background="#ffffff" color="#121212" />
                </div>
                {/* </LogoRaysAnimation> */}
            </div>
            <div className="footer-bottom">
                <div className="footer-info">
                    <a href="mailto:info@himavanstudio.in" className="footer-email">info@himavanstudio.in ↗</a>
                    <p className="footer-credit">We place great emphasis on providing designers, artists, and brands with typography that elevates their visual communication.</p>
                </div>
                <div className="footer-links-social">
                    <div className="social-icons">
                        {/* Placeholder for social icons */}
                        <span className="social-icon">𝕏</span>
                        <span className="social-icon">f</span>
                        <span className="social-icon">📸</span>
                        <span className="social-icon">🐙</span>
                    </div>
                    <div className="bottom-links">
                        <a href="#">License</a>
                        <a href="#">Style Guide</a>
                        <a href="#">Changelog</a>
                    </div>
                </div>
            </div>
            <div className="footer-copyright">
                <p>Developed by Mukul, Powered by React</p>
            </div>
        </footer>
    );
};

export default Footer;
