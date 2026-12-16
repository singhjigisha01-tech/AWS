
import { Link } from "react-router-dom";

function Login() {
    return (
        <div className="login-container">

            <div className="login-box">

                <h1>Login Here</h1>
               

                <form className="login-form">

                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                    />

                    <div className="login-options">
                        <label>
                            <input type="checkbox" />Remember Me
                        </label>

                    </div>

                    <button type="submit" className="login-btn">
                        Login
                    </button>

                    <p className="register-text">
                        Don't have an account?
                       <Link to="/Register">Register Here</Link>
                    </p>

                </form>

            </div>

        </div>
    );
}

export default Login;
