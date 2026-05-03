import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard({ leads }) {

  const newCount = leads.filter(l => l.status === "New").length;
  const contacted = leads.filter(l => l.status === "Contacted").length;
  const converted = leads.filter(l => l.status === "Converted").length;

  const data = {
    labels: ["New", "Contacted", "Converted"],
    datasets: [
      {
        data: [newCount, contacted, converted],
        backgroundColor: ["blue", "orange", "green"],
      },
    ],
  };

  return (
    <div>
      <h2>Analytics</h2>

      <div style={{ width: "300px" }}>
        <Pie data={data} />
      </div>

      <h3>Total Leads: {leads.length}</h3>
    </div>
  );
}

export default Dashboard;