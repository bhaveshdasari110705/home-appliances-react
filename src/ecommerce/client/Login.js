import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
  
function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const validate = () => {

        let newErrors = {};

        // Email

        if (!formData.email.trim()) {

            newErrors.email = "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {

            newErrors.email = "Enter a valid email";

        }

        // Password

        if (!formData.password) {

            newErrors.password = "Password is required";

        } else if (formData.password.length < 8) {

            newErrors.password = "Minimum 8 characters";

        } else if (formData.password.length > 20) {

            newErrors.password = "Maximum 20 characters";

        }

        return newErrors;

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {

            setErrors(validationErrors);

            return;

        }

        // Temporary Login

        const user = {

            name: "Bhavesh",
            email: formData.email

        };

        localStorage.setItem("user", JSON.stringify(user));

        navigate("/");

    };

    return (

        <div className="login-container">

            <form onSubmit={handleSubmit} className="login-form">

                <h2>Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                {errors.email &&

                    <p className="error">{errors.email}</p>

                }

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    specialCharacter="!@#$%^&*()_+[]{}|;:,.<>?/~`"
                    required
                />

                {errors.password &&

                    <p className="error">{errors.password}</p>

                }

                <button>

                    Login

                </button>
                <p className="login-link">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>
            </form>

        </div>

    );

}

export default Login;