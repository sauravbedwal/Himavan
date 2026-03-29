import "./Home1.css";
import Button from "../button/Button";
import greyBox from "../../assets/icons/greyBox.svg";

const Home1 = () => {
    return (
        <div className="home1-wrapper">
            <div className="home1-container">
                <div className="home1-content">
                    <h1 className="home1-title">Know exactly where your product is losing users - in 48 hours</h1>
                    <p className="home1-description">A sharp written audit for early-stage founders / MVP-stage startups. Get a UX review, brand positioning snapshot, and a prioritized fix roadmap — before you spend ₹2L+ on a full design engagement</p>
                    <div className="home1-buttons">
                        <Button label="Start Your Audit" />
                        <Button label="See What's Included" background={"linear-gradient(180deg, #FFFFFF -48.18%, #E7E7E7 199.09%)"} color={"#454545"} width={"201.5px"} />
                    </div>
                </div>
                <div className="home1-image">
                    <img src={greyBox} alt="greyBox" />
                    <img src={greyBox} alt="greyBox" />
                    <img src={greyBox} alt="greyBox" />
                    <img src={greyBox} alt="greyBox" />
                    <img src={greyBox} alt="greyBox" />
                    <img src={greyBox} alt="greyBox" />
                </div>
            </div>
        </div>
    );
};

export default Home1;