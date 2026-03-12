import React from 'react'
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Trader_Accountpage() {
    const navigate = useNavigate();
    const auth2 = localStorage.getItem("userTrader");
    const [Traderdata, setTraderdata] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if trader is logged in
        if (!auth2) {
            alert("Please login first");
            navigate("/Traderlogin");
            return;
        }
        
        // Check if details are already in localStorage
        const cachedDetails = localStorage.getItem("userTraderAccount");
        if (cachedDetails) {
            setTraderdata(JSON.parse(cachedDetails));
            setLoading(false);
        } else {
            getTraderData();
        }
    }, []);
    
    function getTraderData() {
        const traderInfo = JSON.parse(auth2);
        fetch(`http://localhost:8000/trader/get_trader_details/${traderInfo.GST_No}`)
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                if (data.status !== "error") {
                    setTraderdata(data);
                    localStorage.setItem("userTraderAccount", JSON.stringify(data));
                } else {
                    alert(data.error);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching trader details:", error);
                setLoading(false);
            });
    }

    function handleLogout() {
        localStorage.removeItem("userTrader");
        localStorage.removeItem("userTraderAccount");
        navigate("/Traderlogin");
    }

    if (loading) {
        return <div style={{marginTop: "100px", textAlign: "center"}}>Loading...</div>;
    }

    return (
        <>
            <div className="container" style={{marginTop: "100px"}}>
                <div className="card">
                    <div className="card-header bg-success text-white d-flex justify-content-between align-items-center">
                        <h3>Trader Account Dashboard</h3>
                        <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-6">
                                <h5>Business Information</h5>
                                <table className="table table-striped">
                                    <tbody>
                                        <tr>
                                            <th>Trade Name:</th>
                                            <td>{Traderdata.Trade_Name || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>GST Number:</th>
                                            <td>{Traderdata.GST_No || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>Owner Name:</th>
                                            <td>{Traderdata.Name || "N/A"}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="col-md-6">
                                <h5>Contact Information</h5>
                                <table className="table table-striped">
                                    <tbody>
                                        <tr>
                                            <th>Mobile:</th>
                                            <td>{Traderdata.Mobile || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>Email:</th>
                                            <td>{Traderdata.Email || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>District:</th>
                                            <td>{Traderdata.District || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>Taluka:</th>
                                            <td>{Traderdata.Taluka || "N/A"}</td>
                                        </tr>
                                        <tr>
                                            <th>Administrative Office:</th>
                                            <td>{Traderdata.Administrative_Office || "N/A"}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Trader_Accountpage