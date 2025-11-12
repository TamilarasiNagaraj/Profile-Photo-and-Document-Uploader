import React, { useRef, useState } from "react";

function FileUploader() {
  const fileInputRef = useRef(null); // Uncontrolled file input reference
  const [fileDescription, setFileDescription] = useState(""); // Controlled text input
  const [error, setError] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const file = fileInputRef.current.files[0]; // Accessing the actual file object

    // Validation
    if (!file) {
      setError("Please select a file before submitting!");
      setUploadedFile(null);
      return;
    }

    setError("");
    setUploadedFile(file);

    // Simulate final submission (API upload)
    console.log("File Description:", fileDescription);
    console.log("Selected File Object:", file);

    alert("✅ File ready for upload! Check console for details.");
  };

  return (
    <div
      style={{
        margin: "20px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        width: "400px",
        textAlign: "center",
      }}
    >
      <h3>Profile Photo & Document Uploader</h3>

      <form onSubmit={handleSubmit}>
        {/* Controlled Input */}
        <div style={{ marginBottom: "15px" }}>
          <label>Description:</label>
          <br />
          <input
            type="text"
            value={fileDescription}
            onChange={(e) => setFileDescription(e.target.value)}
            placeholder="Enter file description"
            style={{
              width: "90%",
              padding: "8px",
              borderRadius: "6px",
              border: "1px solid #aaa",
            }}
          />
        </div>

        {/* Uncontrolled File Input */}
        <div style={{ marginBottom: "15px" }}>
          <label>Select File:</label>
          <br />
          <input
            type="file"
            ref={fileInputRef}
            style={{ marginTop: "8px" }}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Upload
        </button>
      </form>

      {/* Error Display */}
      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {/* File Preview */}
      {uploadedFile && (
        <div style={{ marginTop: "20px" }}>
          <h3>✅ File Ready:</h3>
          <p>
            <strong>Name:</strong> {uploadedFile.name}
          </p>
          <p>
            <strong>Type:</strong> {uploadedFile.type}
          </p>
          <p>
            <strong>Description:</strong> {fileDescription}
          </p>

          {/* If image file, show preview */}
          {uploadedFile.type.startsWith("image/") && (
            <img
              src={URL.createObjectURL(uploadedFile)}
              alt="Preview"
              width="150"
              height="150"
              style={{
                objectFit: "cover",
                borderRadius: "8px",
                marginTop: "10px",
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default FileUploader;
