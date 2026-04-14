import React from "react";
const JobCard = ({ job }) => {
    return (
      <div
        style={styles.card}
        onMouseEnter={(e) =>
          (e.currentTarget.style.transform = "translateY(-5px)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.transform = "translateY(0)")
        }
      >
        <h3 style={{ marginBottom: "10px" }}>{job.title}</h3>
  
        <p style={{ color: "#777", marginBottom: "5px" }}>
          {job.company}
        </p>
  
        <p style={{ marginBottom: "10px" }}>{job.location}</p>
  
        <span style={styles.badge}>{job.type}</span>
      </div>
    );
  };
  
  const styles = {
    card: {
        background: "#2c2c3e",   
        color: "#fff",           
        borderRadius: "14px",
        padding: "20px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        transition: "0.3s",
        cursor: "pointer"
      },
    badge: {
      background: "#4CAF50",
      color: "#fff",
      padding: "6px 12px",
      borderRadius: "8px",
      fontSize: "12px"
    }
  };

export default JobCard;