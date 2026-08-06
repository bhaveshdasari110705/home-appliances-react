import React, { useState } from "react";
import { Link } from "react-router-dom";
import  { registerUser }  from "../../services/authService";
import { useNavigate } from "react-router-dom";

function Register(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("")
  const [mobile,setMobile] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    try {

        const response = await registerUser({
            name,
            email,
            password
        });

        alert(response.data.message);

        navigate("/login");

    } catch (error) {

    console.log(error);
    console.log(error.response);
    console.log(error.response?.data);

    alert(
        error.response?.data?.message || error.message
    );
}
};
  
  return(
    <div className="register-container">
      <h2>Create New Account</h2>

      <form onSubmit={handleRegister}>
        <label>Name</label>
        <input
              type="text"
              placeholder="Enter Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
        />

        <br /><br />
        <label>Email</label> 
        <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
        />

        <br /><br />
        <label>Mobile</label>
        <input
              type="number"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              pattern="[0-9]{10}"
              required
        />

        <br /><br />
        <label>Password</label>  
        <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              useSpecialChars={true}
              required
        />
        <br /><br />
        <label>Confirm Password</label>
        <input
              type="password"
              placeholder="Enter Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <br /> <br />

        <button type="submit">Register</button>
      </form>
       <p>
                Already have an account?
                <Link to="/login"> Login</Link>
                <br />
                <Link to="/">Home</Link>
            </p>

    </div>
  );
}
export default Register;