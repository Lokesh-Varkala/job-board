import { useState } from "react";
import jobs from "./data/jobs";
import JobCard from "./components/JobCard";

function App() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{backgroundColor: "#1e1e2f",color: "#fff", minHeight: "100vh", padding: "20px" }}>
      
      {/* Header */}
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          fontSize: "32px"
        }}
      >
        🚀 RudraTek Careers
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          marginBottom: "25px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          outline: "none"
        }}
      />

      {/* Job Grid */}
      {filteredJobs.length > 0 ? (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px"
            }}
          >
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2>No jobs found 😢</h2>
          <p>Try a different search</p>
        </div>
      )}

    </div>
  );
}

export default App;