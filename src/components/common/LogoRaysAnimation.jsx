import "./LogoRaysAnimation.css";

const LogoRaysAnimation = ({ children, width = "220px", height = "220px" }) => {
    const style = {
        width,
        height,
    };
    return (
        <div className="logo-rays-container">
            <div className="logo-rays-wrapper">
                <div className="logo-ray ray1" style={style}></div>
                <div className="logo-ray ray2" style={style}></div>
                <div className="logo-ray ray3" style={style}></div>
                <div className="logo-ray ray4" style={style}></div>
                <div className="logo-ray ray5" style={style}></div>
                <div className="logo-rays-content">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default LogoRaysAnimation;
