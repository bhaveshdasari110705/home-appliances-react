import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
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

        // Name
        if (!formData.name.trim()) {

            newErrors.name = "Full Name is required";

        } else if (!/^[A-Za-z ]+$/.test(formData.name)) {

            newErrors.name = "Only letters and spaces allowed";

        } else if (formData.name.length < 3) {

            newErrors.name = "Minimum 3 characters";

        }

        // Email
        if (!formData.email.trim()) {

            newErrors.email = "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {

            newErrors.email = "Enter valid email";

        }

        // Phone
        if (!formData.phone.trim()) {

            newErrors.phone = "Mobile Number is required";

        } else if (!/^[0-9]{10}$/.test(formData.phone)) {

            newErrors.phone = "Enter valid 10 digit mobile number";

        }

        // Password
        if (!formData.password) {

            newErrors.password = "Password is required";

        } else if (
            !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,20}$/.test(formData.password)
        ) {

            newErrors.password =
                "8-20 characters with uppercase, lowercase, number & special character";

        }

        // Confirm Password
        if (!formData.confirmPassword) {

            newErrors.confirmPassword = "Confirm Password is required";

        } else if (formData.password !== formData.confirmPassword) {

            newErrors.confirmPassword = "Passwords do not match";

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

        alert("Registration Successful");

        navigate("/login");

    };

    return (

        <div className="register-container">

            <form className="register-form" onSubmit={handleSubmit}>

                <h2>Create Account</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                />
                {errors.name && <p className="error">{errors.name}</p>}

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <p className="error">{errors.email}</p>}

                <input
                    type="text"
                    name="phone"
                    placeholder="Mobile Number"
                    value={formData.phone}
                    onChange={handleChange}
                />
                {errors.phone && <p className="error">{errors.phone}</p>}

                <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />
                {errors.password && <p className="error">{errors.password}</p>}

                <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />
                {errors.confirmPassword && (
                    <p className="error">{errors.confirmPassword}</p>
                )}

                <div className="show-password">
                    <input
                        type="checkbox"
                        onChange={() => setShowPassword(!showPassword)}
                    />
                    <label>Show Password</label>
                </div>

                <button type="submit">
                    Register
                </button>

                <p className="login-link">
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>

            </form>

        </div>

    );

}

export default Register;