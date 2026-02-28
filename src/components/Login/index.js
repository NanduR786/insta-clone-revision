import { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";


import loginImg from "../../assets/loginImg.png";
import logo from "../../assets/logo.png";
import "./index.css";


export const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();
    const jwtToken = Cookies.get("jwt_token")

    if(jwtToken){
        return <Navigate to="/" replace/>
    }

    // useEffect(() => {
    //     const jwtToken = Cookies.get("jwt_token");
    //     if (jwtToken) {
    //       navigate("/", { replace: true });
    //     }
    //   }, [navigate]);


    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
      
        try {
          const url = "https://apis.ccbp.in/login";
          const options = {
            method: "POST",
            body: JSON.stringify({ username, password }),
          };
      
          const response = await fetch(url, options);
          const data = await response.json();
      
          if (response.ok) {
            Cookies.set("jwt_token", data.jwt_token);
            navigate("/", { replace: true });
          } else {
            setError(data.error_msg);
          }
      
        } catch (err) {
          setError("Something went wrong");
        } finally {
          setIsLoading(false);
        }
      };

    const onChangeUsername = (e) => {
        setUsername(e.target.value);
    };
    const onChangePassword = (e) => {
        setPassword(e.target.value);
    };

    return (
        <section className="login-page-container">
            <div className="login-img-container">
                <img src={loginImg} alt="login" />
            </div>
            <div className="login-form-container">
                <img src={logo} alt="logo" />
                <h1>Insta Share</h1>
                <div className="login-form-container-input">
                    <label htmlFor="username">Username</label>
                    <input type="text" placeholder="Username" id="username" onChange={onChangeUsername} />
                    <label htmlFor="password">Password</label>
                    <input type="password" placeholder="Password" id="password" onChange={onChangePassword} />
                    <button type="submit" onClick={handleSubmit}>Login</button>
                    {error && <p className="login-form-container-input-error">{error}</p>}
                    {isLoading && <p className="login-form-container-input-loading">Loading...</p>}
                </div>
            </div>
        </section>
    );
};

