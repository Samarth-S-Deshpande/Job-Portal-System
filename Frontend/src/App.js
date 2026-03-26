import { useEffect, useState } from "react";

function App() {
  const [jobs, setJobs] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/welcome/v1/posts")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  const searchJobs = () => {
    fetch(`http://localhost:8080/welcome/v1/posts/${searchText}`)
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setMessage("Search completed ✅");
        setTimeout(() => setMessage(""), 2000);
      })
      .catch(() => {
        setMessage("Error fetching data ❌");
      });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🚀 Job Portal</h1>

      {/* 🔍 Search */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search jobs (Java, DevOps...)"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={styles.input}
        />
        <button onClick={searchJobs} style={styles.button}>
          Search
        </button>
      </div>

      {/* 🔔 Popup Message */}
      {message && <div style={styles.popup}>{message}</div>}

      {/* Job Cards */}
      <div style={styles.grid}>
        {jobs.map((job, index) => (
          <div key={index} style={styles.card}>
            <h3 style={{ color: "#2c3e50" }}>{job.title}</h3>

            <p><b>📄 Description:</b> {job.desc}</p>
            <p><b>💼 Experience:</b> {job.exp} years</p>
            <p><b>👨‍💻 Profile:</b> {job.profile}</p>

            <div>
              <b>⚙️ Technologies:</b>
              <div style={styles.techContainer}>
                {job.techs &&
                  job.techs.map((tech, i) => (
                    <span key={i} style={styles.tech}>
                      {tech}
                    </span>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 🎨 Styles */
const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f4f6f8",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    color: "#34495e",
  },
  searchBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    marginRight: "10px",
  },
  button: {
    padding: "10px 15px",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },
  techContainer: {
    marginTop: "10px",
  },
  tech: {
    background: "#2ecc71",
    color: "white",
    padding: "5px 8px",
    borderRadius: "5px",
    marginRight: "5px",
    display: "inline-block",
    marginTop: "5px",
  },
  popup: {
    position: "fixed",
    top: "20px",
    right: "20px",
    background: "#27ae60",
    color: "white",
    padding: "10px 15px",
    borderRadius: "5px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
  },
};

export default App;