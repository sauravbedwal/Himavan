import "./Home2.css";
import Button from "../button/Button";
import whiteImg from "../../assets/icons/whiteImg.svg";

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

            {/* RIGHT PANEL — clips all rays, flex:1 fills remaining space */}
            <div className="home2-right">
                <div className="home2-right-wrapper">
                    {/* 5 rays staggered evenly — always one at each stage of expansion */}
                    <div className="logo-ray ray1"></div>
                    <div className="logo-ray ray2"></div>
                    <div className="logo-ray ray3"></div>
                    <div className="logo-ray ray4"></div>
                    <div className="logo-ray ray5"></div>

                    {/* Static centre logo box */}
                    <div className="home2-logo-box">
                        <img src={whiteImg} alt="logo" />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Home2;