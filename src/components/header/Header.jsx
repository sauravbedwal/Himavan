import "./Header.css"
import logo from "../../assets/icons/logo.svg"
import Button from "../button/Button"

const Header = () => {
    return (
        <>
            <div>
                <nav className="navbar bg-body-tertiary navbar-container">
                    <div className="container-fluid">
                        {/* <a className="navbar-brand">Navbar</a> */}
                        <img src={logo} alt="logo" />
                        <Button label="Get The Audit" />
                    </div>
                </nav>

            </div>
        </>
    )
}

export default Header