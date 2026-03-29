import "./Pricing.css";
import Button from "../button/Button";
import checkIcon from "../../assets/icons/checkIcon.svg";
import recommended from "../../assets/icons/recommended.svg";

const Pricing = () => {
    const plans = [
        {
            name: "Focused Audit",
            price: "₹ 4,999",
            subtitle: "Quick clarity for a specific part of your product",
            features: [
                "Review of one key flow",
                "Top usability issues identified",
                "Clear, actionable fixes",
                "Delivered in 72 hours"
            ],
            recommended: false
        },
        {
            name: "Complete Clarity Audit",
            price: "₹ 7,999",
            subtitle: "For founders serious about building the right product",
            features: [
                "Everything in Focused Audit",
                "Full product-flow analysis",
                "What to build vs remove",
                "Clear user journey mapping",
                "Priority roadmap (what to do first)",
                "Delivered in 48 hours"
            ],
            recommended: true
        }
    ];

    return (
        <>
            <div className="pricing-wrapper"></div>
            <section className="pricing-section">
                <div className="pricing-header">
                    <h2 className="pricing-title">Make the right product decisions, early</h2>
                    <p className="pricing-subtitle">A focused audit to help you move forward with clarity</p>
                </div>
                <div className="pricing-container">
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.recommended ? 'recommended' : ''}`}>

                            {plan.recommended &&
                                <div className="recommended-plan">
                                    <h3 className="plan-name">{plan.name}⭐</h3>
                                    <img src={recommended} alt="recommended" className="recommended-icon" />
                                    {/* <div className="">Complete Clarity Audit</div> */}

                                </div>}
                            {!plan.recommended &&
                                <h3 className="plan-name">{plan.name}</h3>
                            }
                            <div className="plan-price">{plan.price}</div>
                            <p className="plan-subtitle">{plan.subtitle}</p>
                            <ul className="plan-features">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="feature-item">
                                        {/* <span className="check-icon">✓</span> */}
                                        <img src={checkIcon} alt="checkIcon" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};

export default Pricing;
