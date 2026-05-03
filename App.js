import React, { useState, useEffect } from "react";
import LeadList from "./components/LeadList";
import AddLead from "./components/AddLead";
import Dashboard from "./components/Dashboard";
import ActivityLog from "./components/ActivityLog";

function App() {
  const [activeTab, setActiveTab] = useState("leads");
  const [showModal, setShowModal] = useState(false);

  const [leads, setLeads] = useState([]);
  const [activities, setActivities] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedLeads = JSON.parse(localStorage.getItem("leads")) || [];
    const savedActivities = JSON.parse(localStorage.getItem("activities")) || [];

    if (savedLeads.length === 0) {
      const demo = [
        { name: "John Doe", email: "john@email.com", source: "Website", status: "New" },
        { name: "Alice Smith", email: "alice@email.com", source: "Referral", status: "Contacted" },
        { name: "Bob Lee", email: "bob@email.com", source: "Instagram", status: "Converted" },
        { name: "Riya Dev", email: "riyaD@gmail.com", source: "Website", status: "New" },
        { name: "Aliy Steev", email: "aliy@email.com", source: "Website", status: "New" },
        { name: "Cidney Joe", email: "CidJoe@gmail.com", source: "Instagram", status: "Converted" },
        { name: "Mythil Rot", email: "mythil@email.com", source: "Website", status: "New" },
        { name: "Abhay Dath", email: "abhay@email.com", source: "Instagram", status: "Contacted" },
        { name: "Siya Jiv", email: "siya@email.com", source: "Referral", status: "Converted" },
      ];
      setLeads(demo);
    } else {
      setLeads(savedLeads);
    }

    setActivities(savedActivities);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  // Add lead
  const addLead = (newLead) => {
    setLeads([...leads, newLead]);
    setActivities([
      { action: "Added Lead", time: new Date().toLocaleString() },
      ...activities,
    ]);
  };

  return (
    <div style={{ display: "flex" }}>
      
      {/* Sidebar */}
      <div style={{
        width: "220px",
        background: "#1e293b",
        color: "white",
        padding: "20px",
        height: "100vh"
      }}>
        <h2>LeadManager</h2>

        <p onClick={() => setActiveTab("leads")}>All Leads</p>
        <p onClick={() => setActiveTab("analytics")}>Analytics</p>
        <p onClick={() => setActiveTab("activity")}>Activity Log</p>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "20px" }}>
        
        <button onClick={() => setShowModal(true)}>+ Add Lead</button>

        {activeTab === "leads" && <LeadList leads={leads} />}
        {activeTab === "analytics" && <Dashboard leads={leads} />}
        {activeTab === "activity" && <ActivityLog activities={activities} />}

        {showModal && (
          <AddLead
            closeModal={() => setShowModal(false)}
            addLead={addLead}
          />
        )}
      </div>
    </div>
  );
}

export default App;