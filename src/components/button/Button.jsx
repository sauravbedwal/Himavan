import "./Button.css"

/**
 * Button component
 *
 * Props (all optional — CSS defaults apply when not passed):
 *   label        {string}  — button text
 *   width        {string}  — e.g. "200px" or "100%"  (default: 189.31px from CSS)
 *   background   {string}  — any valid CSS background value, incl. gradients
 *   color        {string}  — text color  (default: #ffffff from CSS)
 *   borderColor  {string}  — custom border gradient start color (default: rgba(255,255,255,0.56))
 *   showBorder   {boolean} — show/hide the gradient border  (default: true)
 */
const Button = ({
    label,
    width,
    background,
    color,
    borderColor,
    showBorder = true,
}) => {
    // Only pass defined values so CSS defaults still apply when props are omitted
    const inlineStyle = {
        ...(width      && { width }),
        ...(background && { background }),
        ...(color      && { color }),
        // Expose borderColor as a CSS variable so ::before can use it
        ...(borderColor && { "--btn-border-color": borderColor }),
    }

    return (
        <button
            className={`btn${showBorder ? "" : " btn--no-border"}`}
            style={inlineStyle}
        >
            {label}
        </button>
    )
}

export default Button