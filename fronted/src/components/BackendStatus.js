import React, { useEffect, useState } from "react";
import { api } from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    api
      .health()
      .then((data) => setStatus(data.status === "ok" ? "ok" : "degraded"))
      .catch(() => setStatus("down"));
  }, []);

  if (status === "ok" || status === "checking") return null;

  return (
    <div className="alert alert-warning text-center mb-0 rounded-0" role="alert">
      <strong>Backend is {status === "down" ? "offline" : "starting"}.</strong>{" "}
      Open PowerShell → <code>cd backend</code> → <code>npm run dev</code>. Confirm{" "}
      <code>MONGODB_URI</code> in <code>backend\.env</code> (MongoDB Atlas).{" "}
      <a href="http://localhost:5000/api/health" target="_blank" rel="noreferrer">
        Check health
      </a>
    </div>
  );
}

export default BackendStatus;
