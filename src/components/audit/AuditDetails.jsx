import "./AuditDetails.css";
import audit1 from "../../assets/icons/audit1.svg";
import audit2 from "../../assets/icons/audit2.svg";
import audit3 from "../../assets/icons/audit3.svg";
import audit4 from "../../assets/icons/audit4.svg";

const AuditDetails = () => {
    // const auditItems = [
    //     {
    //         title: "UX Flow Review",
    //         description: "A screen-by-screen review of your key user flows — onboarding, core feature, conversion. Every friction point flagged and explained."
    //     },
    //     {
    //         title: "Brand Positioning Snapshot",
    //         description: "A read on how your visual identity and messaging stacks up against three direct competitors. Where you blend in, where you stand out."
    //     },
    //     {
    //         title: "3 Quick-Win Recommendations",
    //         description: "Three specific, actionable changes you can ship immediately — ranked by effort vs impact. Not vague suggestions. Exact fixes."
    //     },
    //     {
    //         title: "Priority Fix Roadmap",
    //         description: "A structured roadmap showing what to fix now, what to fix next, and what to deprioritize. Your team knows exactly what to build."
    //     }
    // ];

    return (
        <section className="audit-section">
            <div className="audit-header">
                <h2 className="audit-title">What this audit does</h2>
                <p className="audit-subtitle">
                    "Before you invest in design, you need to know exactly what's broken — and what fixing it is actually worth."
                </p>
            </div>
            <div className="audit-grid">
                <div className="audit-img">
                    <img src={audit1} alt="audit1" />
                    <img src={audit2} alt="audit2" />
                </div>
                <div className="audit-img">
                    <img src={audit4} alt="audit4" />
                    <img src={audit3} alt="audit3" />
                </div>
            </div>
            {/* <div className="audit-grid">
                {auditItems.map((item, index) => (
                    <div key={index} className="audit-card">
                        <h3 className="card-title">{item.title}</h3>
                        <p className="card-description">{item.description}</p>
                    </div>
                ))}
            </div> */}
        </section>
    );
};

export default AuditDetails;
