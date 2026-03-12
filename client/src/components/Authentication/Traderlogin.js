import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./adminlogin.css"

function Traderlogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    GST_No: "",
    Password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:8000/trader/trader_login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("Login response:", data);

      if (data.status === "ok") {
        // Save trader data to localStorage
        localStorage.setItem("userTrader", JSON.stringify(data.trader));
        if (data.details) {
          localStorage.setItem("userTraderAccount", JSON.stringify(data.details));
        }
        alert("Login successful!");
        navigate("/Trader_Accountpage");
      } else {
        setErrorMessage(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div className="auth-wrapper_adminLogin">
      <div className="auth-inner_adminLogin">
        <form className="form" id="adminlogin_form" onSubmit={handleSubmit}>
          <h2 id="adminlogin_h2">Trader Login</h2>
     
          <div className="mb-3">
            <label>GST Number</label>
            <input
              type="text"
              className="form-control"
              id="admin_logindata"
              placeholder="Enter Your GST number"
              value={formData.GST_No}
              onChange={(e) => setFormData({ ...formData, GST_No: e.target.value })}
              required
            />
          </div> 
        
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              id="admin_logindata"
              placeholder="Enter Password"
              value={formData.Password}
              onChange={(e) => setFormData({ ...formData, Password: e.target.value })}
              required
            />
            {errorMessage && <p style={{color: "red", marginTop: "3px"}}>{errorMessage}</p>}
          </div>
       
          <div className="d-grid">
            <button type="submit" className="btn btn-primary" id="admin_singinbtn">
              Submit
            </button>
          </div>
        </form>

        <div id="admin_rightside">
          <img id="admin_rightimg" src="./imgs/logopng.png" alt="loginimg"></img>
        </div>
      </div>
    </div>
  );
}

export default Traderlogin;
