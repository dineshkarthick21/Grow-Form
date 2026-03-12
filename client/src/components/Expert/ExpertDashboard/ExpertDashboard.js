import React, { useEffect, useState, useContext } from "react";
import { Button, Card } from "react-bootstrap";
import "./ExpertDashboard.css";
import { AppContext } from "../../AuthenticateFarmer/Farmer_account/appContext";

function ExpertDashboard() {
  const [FarmerList, setFarmerList] = useState([]);
  const [chatbox, setchatbox] = useState(false);
  const [FarmerMobile, setFarmerMobile] = useState("");
  const [ChatboxFarmername, setChatboxFarmername] = useState("");
  const { socket } = useContext(AppContext);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const expertData = JSON.parse(localStorage.getItem("expert"));

  useEffect(() => {
    // Check if expert is logged in
    if (!expertData) {
      window.location.href = "/Expertlogin";
      return;
    }
    getFarmersList();
  }, []);

  function getFarmersList() {
    fetch(`http://localhost:8000/expert/list_of_farmers/${expertData.Email}`, {
      method: "GET",
      crossDomain: true,
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        if (data.status === "ok") {
          setFarmerList(data.data);
        }
      })
      .catch((error) => {
        console.error("Error fetching farmers:", error);
      });
  }

  function handleChatWithFarmer(farmerMobile) {
    console.log("Opening chat with farmer:", farmerMobile);
    socket.emit("join-in-expertroom", {
      content: "Expert joined",
      Farmer: farmerMobile,
      expert_email: expertData.Email,
    });
    
    socket.off("get-roommessages").on("get-roommessages", (data) => {
      console.log("Messages received:", data);
      setMessages(data);
    });

    setchatbox(true);
    setFarmerMobile(farmerMobile);
    setChatboxFarmername(`Farmer ${farmerMobile}`);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (message.trim() === "") return;

    socket.emit("send-message-expert", {
      content: message,
      Farmer: FarmerMobile,
      expert_email: expertData.Email,
    });
    setMessage("");
  }

  function handleLogout() {
    localStorage.removeItem("expert");
    window.location.href = "/Expertlogin";
  }

  return (
    <>
      <div className="expert-dashboard-container">
        <div className="expert-header">
          <h1>Expert Dashboard</h1>
          <div className="expert-info">
            <p>Welcome, <strong>{expertData?.Name}</strong></p>
            <p>Email: {expertData?.Email}</p>
            <Button variant="danger" onClick={handleLogout}>Logout</Button>
          </div>
        </div>

        <div className="dashboard-content">
          {/* Farmers List Section */}
          <div className="farmers-section">
            <h3>Farmers Requesting Help</h3>
            {FarmerList.length > 0 ? (
              <div className="farmers-list">
                {FarmerList.map((farmerId, idx) => (
                  <Card key={idx} className="farmer-card">
                    <Card.Body>
                      <Card.Title>Farmer ID: {farmerId}</Card.Title>
                      <Button 
                        variant="primary" 
                        onClick={() => handleChatWithFarmer(farmerId)}
                      >
                        Open Chat
                      </Button>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="no-farmers">No farmers have contacted you yet.</p>
            )}
          </div>

          {/* Chat Box Section */}
          {chatbox && (
            <div className="chat-section">
              <div className="chat-container">
                <div className="chat-header">
                  <h4>{ChatboxFarmername}</h4>
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={() => setchatbox(false)}
                  >
                    Close Chat
                  </Button>
                </div>
                
                <div className="chat-messages">
                  {messages.length > 0 ? (
                    messages.map((msg, idx) => (
                      <div 
                        key={idx} 
                        className={`message ${msg.expert_email ? 'expert-message' : 'farmer-message'}`}
                      >
                        <p>{msg.content}</p>
                        <small>{new Date(msg.createdAt).toLocaleString()}</small>
                      </div>
                    ))
                  ) : (
                    <p className="no-messages">No messages yet. Start the conversation!</p>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="chat-input-form">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button type="submit" variant="success">Send</Button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ExpertDashboard;
