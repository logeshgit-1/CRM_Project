import { useState } from "react";

import LeadList from "./pages/LeadList";
import AddLead from "./pages/AddLead";
import EditLead from "./pages/EditLead";
import Dashboard from "./pages/Dashboard";
import ViewLead from "./pages/ViewLead";
import BulkUpload from "./pages/BulkUpload";

import Layout from "./components/Layout";


function App() {

  const [page, setPage] = useState("dashboard");

  const [selectedLeadId, setSelectedLeadId] = useState(null);


  // Edit Lead
  const handleEdit = (id) => {

    setSelectedLeadId(id);

    setPage("edit");

  };


  // View Lead
  const handleView = (id) => {

    setSelectedLeadId(id);

    setPage("view");

  };


  return (

    <Layout setPage={setPage}>

      {/* Dashboard */}

      {page === "dashboard" && (
        <Dashboard />
      )}


      {/* Lead List */}

      {page === "list" && (
        <LeadList
          onEdit={handleEdit}
          onView={handleView}
        />
      )}


      {/* Add Lead */}

      {page === "add" && (
        <AddLead />
      )}


      {/* Edit Lead */}

      {page === "edit" && (
        <EditLead
          leadId={selectedLeadId}
          onBack={() => setPage("list")}
        />
      )}


      {/* View Lead */}

      {page === "view" && (
        <ViewLead
          leadId={selectedLeadId}
          onBack={() => setPage("list")}
        />
      )}

       {/* bulkUpload */}
      {page === "bulkUpload" && (
      <BulkUpload />
       )}

    </Layout>

  );

}

export default App;