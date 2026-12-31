import logo from "../assets/illustrations/logo.png";
import "../styles/Navbar.css";

function Navbar() {
    return(
        <section id="navbar" className="navbar">
            <div className="nav-contents">

                <img className="navbar-logo"src={logo} alt="Cozy Kitchen logo" />

                <nav className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#discover">Discover</a>
                    <a href="#crew">Meet the Crew</a>
                    <a href="#community">Community</a>
                    <a href="#myCookbook">My CookBook</a>
                    <button className="signin-button"type="button">Sign In</button>
                </nav>
            </div>
        </section>
    );
}

export default Navbar;