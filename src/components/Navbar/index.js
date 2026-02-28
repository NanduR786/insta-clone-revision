import logo from '../../assets/logo.png';
import './index.css';
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom';


export const Navbar = () => {
    const navigate = useNavigate()

    const onLogout = () => {
        Cookies.remove("jwt_token")
        navigate("/login", { replace: true });
    }

    const getProfile = () => {
        navigate("/profile")
    }

    return (
        <section className="navbar">
            <div className="navbar-section">
                <div className="brand-logo-container">
                    <img src={logo} alt="logo" />
                    <h1>Insta Share</h1>
                </div>
                <div className="nav-items-container">
                    <div className="nav-search-container">
                        <input
                            type="search"
                            className="nav-search-input"
                            placeholder="Search Caption"
                        />
                        <div className="nav-search-icon">
                            🔍
                        </div>
                    </div>
                    <button type="button" className="nav-link nav-link-active">
                        Home
                    </button>
                    <button type="button" className="nav-link" onClick={getProfile}>
                        Profile
                    </button>
                    <button type="button" className="nav-logout-button" onClick={onLogout}>
                        Logout
                    </button>
                </div>
            </div>

        </section>
    )
}