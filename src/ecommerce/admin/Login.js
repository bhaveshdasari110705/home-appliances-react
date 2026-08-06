import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import "./Admin.css";

function Login() {

    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await loginUser({
    email,
    password
});

console.log("Response:", response);
console.log("Response Data:", response.data);

localStorage.setItem("token", response.data.token);
localStorage.setItem("user", JSON.stringify(response.data.user));

console.log("Saved User:", localStorage.getItem("user"));
console.log("Saved Token:", localStorage.getItem("token"));

navigate("/profile");

    } catch (error) {
    console.log(error);
    console.log(error.response);
    console.log(error.response?.data);

    alert(error.response?.data?.message || "Login Failed");
}
};
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
};
    return (

        <div className="admin-login">

            <div className="admin-login-box">

                <div className="admin-left">

                    <h1>HomeDeal</h1>

                    <h2>Admin Panel</h2>

                    <p>
                        Welcome back! Login to manage products,
                        categories, customers and orders.
                    </p>

                </div>

                <div className="admin-right">

                    <form onSubmit={handleLogin}>

                        <h2>Admin Login</h2>

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                        />

                        <label className="show-password">

                            <input
                                type="checkbox"
                                onChange={() =>
                                    setShowPassword(!showPassword)
                                }
                            />

                            Show Password

                        </label>

                        <button type="submit">
                            Login
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default Login;