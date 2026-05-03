import React, { useState } from "react";
import "./modal.css";

function AddLead({ closeModal, addLead }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    source: "",
    status: "New",
    notes: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    addLead(formData);

    // you can later connect backend here

    alert("Lead Added Successfully!");

    closeModal(); // close popup
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <div className="modal-header">
          <h2>Add New Lead</h2>
          <span className="close-btn" onClick={closeModal}>×</span>
        </div>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="source"
            placeholder="Source (Website, Referral...)"
            value={formData.source}
            onChange={handleChange}
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>

          <textarea
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
          ></textarea>

          <div className="modal-actions">
            <button type="button" onClick={closeModal} className="cancel-btn">
              Cancel
            </button>

            <button type="submit" className="save-btn">
              Save Lead
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddLead;