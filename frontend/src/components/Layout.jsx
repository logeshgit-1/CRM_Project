function Layout({ children, setPage }) {

  return (
    <div className="d-flex min-vh-100">

      {/* Sidebar */}
      <div
        className="bg-dark text-white p-3"
        style={{ width: "240px" }}
      >

        <h3 className="text-center mb-4">
          CRM
        </h3>

        <button
          className="btn btn-dark text-white w-100 text-start mb-2"
          onClick={() => setPage("dashboard")}
        >
          🏠 Dashboard
        </button>

        <button
          className="btn btn-dark text-white w-100 text-start mb-2"
          onClick={() => setPage("list")}
        >
          👥 Leads
        </button>

        <button
          className="btn btn-dark text-white w-100 text-start mb-2"
          onClick={() => setPage("add")}
        >
          ➕ Add Lead
        </button>

         <button
          className="btn btn-dark text-white w-100 text-start mb-2"
         onClick={() => setPage("bulkUpload")}
          >
           📤 Bulk Upload
          </button>
      </div>


      {/* Main Content */}
      <div className="flex-grow-1">

        {/* Navbar */}
        <nav className="navbar navbar-light bg-light border-bottom px-4">

          <span className="navbar-brand mb-0 h4">
            CRM Lead Management
          </span>

          <span>
            Admin
          </span>

        </nav>


        {/* Page Content */}
        <main className="p-4">
          {children}
        </main>

      </div>

    </div>
  );
}

export default Layout;