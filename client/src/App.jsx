import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    axios
      .get("/api/health")
      .then((res) => setStatus(res.data.message))
      .catch(() => setStatus("Could not reach the server"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy-950">
      <div className="text-center text-white space-y-4">
        <h1 className="text-3xl font-bold">
          Shop<span className="text-brand">ify</span> Clone
        </h1>
        <p className="text-gray-400">Phase 1: Project Setup</p>
        <p className="inline-block px-4 py-2 rounded-lg bg-navy-900 border border-navy-800">
          Backend status: <span className="text-brand-light">{status}</span>
        </p>
      </div>
    </div>
  );
}

export default App;
