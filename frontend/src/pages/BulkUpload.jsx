import { useState } from "react";
import api from "../services/api";

function BulkUpload() {

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleFileChange = (e) => {

    setFile(e.target.files[0]);

    setMessage("");
    setError("");
  };


  const handleUpload = async () => {

    if (!file) {
      setError("Please select a CSV or Excel file");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await api.post(
        "leads/bulk-upload/",
        formData
      );

      setMessage(
        `${response.data.created} leads uploaded successfully`
      );

      setError("");

      setFile(null);

    } catch (error) {

      console.log("Bulk Upload Error:", error);

      setError("Failed to upload leads");

      setMessage("");
    }
  };


  return (

    <div className="container mt-4">

      <div className="card shadow-sm">

        <div className="card-body">

          <h2 className="mb-3">
            Bulk Lead Upload
          </h2>

          <p className="text-muted">
            Upload multiple leads using CSV or Excel file.
          </p>


          <div className="mb-3">

            <label className="form-label">
              Select File
            </label>

            <input
              type="file"
              className="form-control"
              accept=".csv,.xlsx"
              onChange={handleFileChange}
            />

          </div>


          {file && (

            <p className="text-muted">
              Selected File: <strong>{file.name}</strong>
            </p>

          )}


          <button
            className="btn btn-primary"
            onClick={handleUpload}
          >
            Upload Leads
          </button>


          {message && (

            <div className="alert alert-success mt-3">
              {message}
            </div>

          )}


          {error && (

            <div className="alert alert-danger mt-3">
              {error}
            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default BulkUpload;