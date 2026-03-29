import "./Home2.css";
import Button from "../button/Button";
import whiteImg from "../../assets/icons/whiteImg.svg";
import LogoRaysAnimation from "../common/LogoRaysAnimation";
const Home2 = () => {
    return (
        <div className="home2-container">

            {/* LEFT CONTENT */}
            <div className="home2-content">
                <h1 className="home2-title">
                    Most startups redesign the
                    <i style={{ color: "#FFFFFFB2", fontWeight: 600 }}> wrong thing</i>
                </h1>
                <p className="home2-description">
                    Avoid wasting ₹1,50,000+ on the wrong product decisions. A bad brief,
                    unclear positioning, or misunderstood user flows mean that investment
                    rebuilds the wrong thing.
                </p>
                <Button
                    label={"Start with clarity before design"}
                    background={"linear-gradient(180deg, #FFFFFF -48.18%, #E7E7E7 199.09%)"}
                    color={"#454545"}
                    width={"270px"}
                />
            </div>

            {/* OLD RIGHT PANEL — clips all rays, flex:1 fills remaining space */}
            {/* <div className="home2-right">
                <div className="home2-right-wrapper">
                    <div className="logo-ray ray1"></div>
                    <div className="logo-ray ray2"></div>
                    <div className="logo-ray ray3"></div>
                    <div className="logo-ray ray4"></div>
                    <div className="logo-ray ray5"></div>

                    <div className="home2-logo-box">
                        <img src={whiteImg} alt="logo" />
                    </div>
                </div>
            </div> */}
            {/* RIGHT PANEL — now using shared animation component */}
            <div className="home2-right">
                <LogoRaysAnimation>
                    <div className="home2-logo-box">
                        <img src={whiteImg} alt="logo" />
                    </div>
                </LogoRaysAnimation>
            </div>

        </div>
    );
};

export default Home2;