import "./Home2.css";
import Button from "../button/Button";
import whiteImg from "../../assets/icons/whiteImg.svg"

const Home2 = () => {
    return (
        <div className="home2-container">
            <div className="home2-content">
                <h1 className="home2-title">Most startups redesign the
                    <i style={{ color: "#FFFFFFB2", fontWeight: 600 }}> wrong thing</i></h1>
                <p className="home2-description">Avoid wasting ₹1,50,000+ on the wrong product decisions . A bad brief, unclear positioning, or misunderstood user flows mean that investment rebuilds the wrong thing.</p>
                <Button label={"Start with clarity before design"} background={"linear-gradient(180deg, #FFFFFF -48.18%, #E7E7E7 199.09%)"} color={"#454545"} width={"260px"} />
            </div>
            <div className="home2-outerbox">
                <div className="home2-innerbox1">
                    <div className="home2-innerbox2">
                        <div className="home2-innerbox3">
                            <img src={whiteImg} alt="whiteImg" />

                            {/* <div className="home2-innerbox4">
                                <img src={whiteImg} alt="whiteImg" />
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home2;