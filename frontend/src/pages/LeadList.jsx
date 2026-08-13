import { useEffect, useState } from "react";
import api from "../services/api";

function LeadList({ onEdit, onView }) {

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [deleteId, setDeleteId] = useState(null);
const [showDeleteModal, setShowDeleteModal] = useState(false);


  // Get all leads
  useEffect(() => {

    api.get("leads/")
      .then((response) => {

        console.log(response.data);

        setLeads(response.data);

      })
      .catch((error) => {

        console.log(error);

      });

  }, []);


  // Delete Lead
const handleDelete = async () => {

  try {

    await api.delete(`leads/${deleteId}/`);

    alert("Lead Deleted Successfully!");

    setLeads(
      leads.filter((lead) => lead.id !== deleteId)
    );

    setShowDeleteModal(false);
    setDeleteId(null);

  } catch (error) {

    console.log("Delete Error:", error);

    alert("Failed to delete lead");

  }

};


  return (

    <div className="mt-4">

      <h2 className="mb-3">
        Lead List
      </h2>


      {/* Search */}
      <div className="mb-3">

        <input
          type="text"
          className="form-control"
          placeholder="Search by name, mobile or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>


      {/* Filters */}
      <div className="row mb-3">

        {/* Status Filter */}
        <div className="col-md-6">

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >

            <option value="">
              All Status
            </option>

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


        {/* Priority Filter */}
        <div className="col-md-6">

          <select
            className="form-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >

            <option value="">
              All Priority
            </option>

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

      </div>


      {/* Lead Table */}
      <table className="table table-bordered table-striped">

        <thead>

          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Action</th>
          </tr>

        </thead>


        <tbody>

          {leads
            .filter((lead) => {

              // Search condition
              const matchesSearch =
                lead.name
                  .toLowerCase()
                  .includes(search.toLowerCase()) ||

                lead.mobile.includes(search) ||

                lead.email
                  .toLowerCase()
                  .includes(search.toLowerCase());


              // Status condition
              const matchesStatus =
                statusFilter === "" ||
                lead.status === statusFilter;


              // Priority condition
              const matchesPriority =
                priorityFilter === "" ||
                lead.priority === priorityFilter;


              // All conditions must be true
              return (
                matchesSearch &&
                matchesStatus &&
                matchesPriority
              );

            })

            .map((lead) => (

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
                  {lead.email}
                </td>

                <td>

               {/* View */}
               <button className="btn btn-info btn-sm me-2"
                onClick={() => onView(lead.id)}>
                View
                 </button>

                  {/* Edit */}
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => onEdit(lead.id)}
                  >
                    Edit
                  </button>


                  {/* Delete */}
                  <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                  setDeleteId(lead.id);
                  setShowDeleteModal(true);
                  }}>Delete
                  </button>

                </td>

              </tr>

            ))}

        </tbody>

      </table>
    {/* DELETE MODAL */}
    {showDeleteModal && (

      <div
        className="modal d-block"
        style={{
          backgroundColor: "rgba(0,0,0,0.5)"
        }}
      >

        <div className="modal-dialog modal-dialog-centered">

          <div className="modal-content">

            <div className="modal-header">

              <h5 className="modal-title">
                Confirm Delete
              </h5>

              <button
                type="button"
                className="btn-close"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteId(null);
                }}
              ></button>

            </div>


            <div className="modal-body">

              <p>
                Are you sure you want to delete this lead?
              </p>

            </div>


            <div className="modal-footer">

              <button
                className="btn btn-secondary"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteId(null);
                }}
              >
                Cancel
              </button>


              <button
                className="btn btn-danger"
                onClick={handleDelete}
              >
                Confirm Delete
              </button>

            </div>

          </div>

        </div>

      </div>

    )}


  </div>
);
}

export default LeadList;