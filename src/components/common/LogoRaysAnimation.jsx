import "./LogoRaysAnimation.css";

const LogoRaysAnimation = ({ children }) => {
    return (
        <div className="logo-rays-container">
            <div className="logo-rays-wrapper">
                <div className="logo-ray ray1"></div>
                <div className="logo-ray ray2"></div>
                <div className="logo-ray ray3"></div>
                <div className="logo-ray ray4"></div>
                <div className="logo-ray ray5"></div>
                <div className="logo-rays-content">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default LogoRaysAnimation;
