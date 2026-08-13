import { useEffect, useState } from "react";
import api from "../services/api";

function ViewLead({ leadId, onBack }) {

  const [lead, setLead] = useState(null);

  useEffect(() => {

    if (!leadId) return;

    const fetchLead = async () => {

      try {

        const response = await api.get(`leads/${leadId}/`);

        setLead(response.data);

      } catch (error) {

        console.log("View Lead Error:", error);

      }

    };

    fetchLead();

  }, [leadId]);


  if (!lead) {

    return (
      <div className="text-center mt-5">
        Loading...
      </div>
    );

  }


  return (

    <div>

      <h2 className="fw-bold mb-1">
        Lead Details
      </h2>

      <p className="text-muted mb-4">
        View complete lead information
      </p>


      <div className="card shadow-sm border-0">

        <div className="card-body p-4">

          <div className="row">

            <div className="col-md-6 mb-3">
              <strong>Name</strong>
              <p>{lead.name}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Mobile</strong>
              <p>{lead.mobile}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Email</strong>
              <p>{lead.email}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Course</strong>
              <p>{lead.course}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Branch</strong>
              <p>{lead.branch}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Source</strong>
              <p>{lead.source}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Status</strong>
              <p>
                <span className="badge bg-primary">
                  {lead.status}
                </span>
              </p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Priority</strong>
              <p>
                <span className="badge bg-warning text-dark">
                  {lead.priority}
                </span>
              </p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Follow-up Date</strong>
              <p>{lead.followup_date}</p>
            </div>

            <div className="col-md-6 mb-3">
              <strong>Follow-up Time</strong>
              <p>{lead.followup_time}</p>
            </div>

            <div className="col-12 mb-3">
              <strong>Notes</strong>
              <p>{lead.notes}</p>
            </div>

          </div>


          <button
            className="btn btn-secondary"
            onClick={onBack}
          >
            Back to Leads
          </button>

        </div>

      </div>

    </div>

  );
}

export default ViewLead;