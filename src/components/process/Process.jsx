import "./Process.css";
import processImg from "../../assets/icons/processImg.svg";
const Process = () => {
    const processSteps = [
        {
            title: "Book & brief",
            description: "Pay and fill in a short intake form with your product URL, target audience, and the one thing you most want to understand. Takes 5 minutes."
        },
        {
            title: "Audit in 48 hours",
            description: "Himavan reviews your product, runs the full analysis, and writes the report. No calls, no back-and-forth. You'll hear from us only when it's done."
        },
        {
            title: "Get your roadmap",
            description: "A PDF lands in your inbox. Share it with your team. Act on the quick wins immediately. Use the roadmap to brief your next design phase."
        }
    ];

    return (
        <section className="process-section">
            <h2 className="process-title">How it works</h2>
            <div className="process-container">
                {processSteps.map((step, index) => (
                    <div key={index} className="process-step">
                        <div className="step-content">
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                        </div>
                        <div className="step-image-container">
                            <img src={processImg} alt="processImg" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Process;
