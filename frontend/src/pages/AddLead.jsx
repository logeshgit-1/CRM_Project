import { useState } from "react";
import api from "../services/api";

function AddLead() {

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "",
    branch: "",
    source: "",
    status: "New",
    priority: "Medium",
    notes: "",
    followup_date: "",
    followup_time: "",
  });

  const [message, setMessage] = useState("");


  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("leads/", formData);

      setMessage("Lead added successfully!");

      setFormData({
        name: "",
        mobile: "",
        email: "",
        course: "",
        branch: "",
        source: "",
        status: "New",
        priority: "Medium",
        notes: "",
        followup_date: "",
        followup_time: "",
      });

    } catch (error) {

      console.log("Add Lead Error:", error);

      setMessage("Failed to add lead.");

    }

  };


  return (

    <div>

      <h2 className="fw-bold mb-1">
        Add Lead
      </h2>

      <p className="text-muted mb-4">
        Add a new lead to your CRM
      </p>


      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}


      <div className="card shadow-sm border-0">

        <div className="card-body p-4">

          <form onSubmit={handleSubmit}>

            <div className="row">

              {/* Name */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  required
                />

              </div>


              {/* Mobile */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Mobile
                </label>

                <input
                  type="text"
                  name="mobile"
                  className="form-control"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  required
                />

              </div>


              {/* Email */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />

              </div>


              {/* Course */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Course
                </label>

                <input
                  type="text"
                  name="course"
                  className="form-control"
                  value={formData.course}
                  onChange={handleChange}
                  placeholder="Enter course"
                  required
                />

              </div>


              {/* Branch */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Branch
                </label>

                <input
                  type="text"
                  name="branch"
                  className="form-control"
                  value={formData.branch}
                  onChange={handleChange}
                  placeholder="Enter branch"
                  required
                />

              </div>


              {/* Source */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Source
                </label>

                <select
                  name="source"
                  className="form-select"
                  value={formData.source}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Source
                  </option>

                  <option value="Website">
                    Website
                  </option>

                  <option value="Facebook">
                    Facebook
                  </option>

                  <option value="Instagram">
                    Instagram
                  </option>

                  <option value="Referral">
                    Referral
                  </option>

                </select>

              </div>


              {/* Status */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Status
                </label>

                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >

                  <option value="New">
                    New
                  </option>

                  <option value="Contacted">
                    Contacted
                  </option>

                  <option value="Interested">
                    Interested
                  </option>

                  <option value="Converted">
                    Converted
                  </option>

                  <option value="Lost">
                    Lost
                  </option>

                </select>

              </div>


              {/* Priority */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Priority
                </label>

                <select
                  name="priority"
                  className="form-select"
                  value={formData.priority}
                  onChange={handleChange}
                >

                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                </select>

              </div>


              {/* Followup Date */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Follow-up Date
                </label>

                <input
                  type="date"
                  name="followup_date"
                  className="form-control"
                  value={formData.followup_date}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* Followup Time */}

              <div className="col-md-6 mb-3">

                <label className="form-label">
                  Follow-up Time
                </label>

                <input
                  type="time"
                  name="followup_time"
                  className="form-control"
                  value={formData.followup_time}
                  onChange={handleChange}
                  required
                />

              </div>


              {/* Notes */}

              <div className="col-12 mb-4">

                <label className="form-label">
                  Notes
                </label>

                <textarea
                  name="notes"
                  className="form-control"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter notes"
                ></textarea>

              </div>


              {/* Buttons */}

              <div className="col-12">

                <button
                  type="submit"
                  className="btn btn-primary me-2"
                >
                  Add Lead
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    window.history.back()
                  }
                >
                  Cancel
                </button>

              </div>

            </div>

          </form>

        </div>

      </div>

    </div>

  );
}

export default AddLead;