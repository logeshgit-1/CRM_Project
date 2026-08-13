import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

  const [leads, setLeads] = useState([]);

  useEffect(() => {

    const fetchLeads = async () => {

      try {

        const response = await api.get("leads/");

        setLeads(response.data);

      } catch (error) {

        console.log("Dashboard Error:", error);

      }

    };

    fetchLeads();

  }, []);


  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const contactedLeads = leads.filter(
    (lead) => lead.status === "Contacted"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

const interestedLeads = leads.filter(
  (lead) => lead.status === "Interested"
).length;

const lostLeads = leads.filter(
  (lead) => lead.status === "Lost"
).length;

const highPriorityLeads = leads.filter(
  (lead) => lead.priority === "High"
).length;


  return (

    <div>

      <h2 className="fw-bold mb-1">
        Dashboard
      </h2>

      <p className="text-muted mb-4">
        CRM Lead Management Overview
      </p>


      <div className="row g-4">


        {/* Total Leads */}

        <div className="col-md-3">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h6 className="text-muted">
                Total Leads
              </h6>

              <h2 className="fw-bold">
                {totalLeads}
              </h2>

            </div>

          </div>

        </div>


        {/* New Leads */}

        <div className="col-md-3">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h6 className="text-muted">
                New Leads
              </h6>

              <h2 className="fw-bold text-primary">
                {newLeads}
              </h2>

            </div>

          </div>

        </div>


        {/* Contacted Leads */}

        <div className="col-md-3">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h6 className="text-muted">
                Contacted
              </h6>

              <h2 className="fw-bold text-warning">
                {contactedLeads}
              </h2>

            </div>

          </div>

        </div>


        {/* Converted Leads */}

        <div className="col-md-3">

          <div className="card shadow-sm border-0">

            <div className="card-body">

              <h6 className="text-muted">
                Converted
              </h6>

              <h2 className="fw-bold text-success">
                {convertedLeads}
              </h2>

            </div>

          </div>

        </div>

      </div>
  {/* Lead Summary */}

  <div className="row g-4 mt-2">

    <div className="col-md-4">

      <div className="card shadow-sm border-0">

        <div className="card-body">

          <h6 className="text-muted">
            Interested Leads
          </h6>

          <h3 className="fw-bold text-info">
            {interestedLeads}
          </h3>

        </div>

      </div>

    </div>


    <div className="col-md-4">

      <div className="card shadow-sm border-0">

        <div className="card-body">

          <h6 className="text-muted">
            Lost Leads
          </h6>

          <h3 className="fw-bold text-danger">
            {lostLeads}
          </h3>

        </div>

      </div>

    </div>


    <div className="col-md-4">

      <div className="card shadow-sm border-0">

        <div className="card-body">

          <h6 className="text-muted">
            High Priority
          </h6>

          <h3 className="fw-bold text-warning">
            {highPriorityLeads}
          </h3>

        </div>

      </div>

    </div>

  </div>

      {/* Recent Leads */}

      <div className="card shadow-sm border-0 mt-4">

        <div className="card-body">

          <h5 className="fw-bold mb-3">
            Recent Leads
          </h5>

          <div className="table-responsive">

            <table className="table table-hover">

              <thead>

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Status</th>
                  <th>Priority</th>
                </tr>

              </thead>

              <tbody>

                {leads.slice(-5).reverse().map((lead) => (

                  <tr key={lead.id}>

                    <td>
                      {lead.id}
                    </td>

                    <td>
                      {lead.name}
                    </td>

                    <td>
                      {lead.mobile}
                    </td>

                    <td>
                      {lead.status}
                    </td>

                    <td>
                      {lead.priority}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* Follow-up Leads */}

<div className="card shadow-sm border-0 mt-4">

  <div className="card-body">

    <h5 className="fw-bold mb-3">
      Follow-up Leads
    </h5>

    <div className="table-responsive">

      <table className="table table-hover">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Follow-up Date</th>
            <th>Follow-up Time</th>
          </tr>

        </thead>

        <tbody>

          {leads
            .filter((lead) => lead.followup_date)
            .slice(0, 5)
            .map((lead) => (

              <tr key={lead.id}>

                <td>{lead.id}</td>

                <td>{lead.name}</td>

                <td>{lead.mobile}</td>

                <td>{lead.followup_date}</td>

                <td>{lead.followup_time}</td>

              </tr>

            ))}

        </tbody>

      </table>

    </div>

  </div>

</div>

    </div>

  );

}

export default Dashboard;